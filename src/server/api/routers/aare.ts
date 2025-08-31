import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

const AARE_API_BASE = "https://aareguru.existenz.ch/v2018";

const AareDataSchema = z.object({
  aare: z.object({
    location: z.string(),
    temperature: z.number(),
    temperature_text: z.string(),
    flow: z.number().nullable().optional(),
    flow_text: z.string().nullable().optional(),
    timestring: z.string(),
  }),
  weather: z
    .object({
      current: z.object({
        tt: z.number(),
      }),
      today: z.object({
        n: z.object({
          tt: z.number(), // today max (night)
        }),
        v: z.object({
          tt: z.number(), // today min (vormittag/morning)
        }),
      }),
    })
    .optional(),
  aarepast: z
    .array(
      z.object({
        timestamp: z.number(),
        temperature: z.number().nullable(),
        flow: z.number(),
      }),
    )
    .optional(),
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const HistoricalDataSchema = z.array(
  z.object({
    timestamp: z.number(),
    temperature: z.number().nullable(),
    flow: z.number(),
  }),
);

type HistoricalDataItem = z.infer<typeof HistoricalDataSchema>[0];

export const aareRouter = createTRPCRouter({
  getCurrentTemperature: publicProcedure
    .input(
      z.object({
        city: z.string().default("bern"),
      }),
    )
    .query(async ({ input }) => {
      try {
        const response = await fetch(
          `${AARE_API_BASE}/current?city=${input.city}`,
        );
        if (!response.ok) {
          throw new Error(`Failed to fetch data: ${response.statusText}`);
        }
        const data: unknown = await response.json();
        return AareDataSchema.parse(data);
      } catch (error) {
        console.error("Error fetching current temperature:", error);
        throw new Error("Failed to fetch current temperature data");
      }
    }),

  getHistoricalData: publicProcedure
    .input(
      z.object({
        city: z.string().default("bern"),
        days: z.number().min(1).max(30).default(7),
      }),
    )
    .query(async ({ input }) => {
      try {
        const response = await fetch(
          `${AARE_API_BASE}/current?city=${input.city}`,
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch data: ${response.statusText}`);
        }

        const data: unknown = await response.json();
        const parsedData = AareDataSchema.parse(data);

        // Use the aarepast data from the current endpoint
        if (parsedData.aarepast && Array.isArray(parsedData.aarepast)) {
          const now = Date.now() / 1000;
          const cutoffTime = now - input.days * 24 * 60 * 60;

          return parsedData.aarepast
            .filter((item: HistoricalDataItem) => item.timestamp >= cutoffTime)
            .map((item: HistoricalDataItem) => ({
              timestamp: new Date(item.timestamp * 1000).toISOString(),
              aare_temperature: item.temperature,
              weather_temperature: undefined, // Weather data is separate
            }))
            .filter((item) => item.aare_temperature !== null);
        }

        return [];
      } catch (error) {
        console.error("Error fetching historical data:", error);
        throw new Error("Failed to fetch historical data");
      }
    }),

  getMultipleCities: publicProcedure
    .input(
      z.object({
        cities: z.array(z.string()).default(["bern", "thun", "basel"]),
      }),
    )
    .query(async ({ input }) => {
      try {
        const promises = input.cities.map(async (city) => {
          const response = await fetch(`${AARE_API_BASE}/current?city=${city}`);
          if (!response.ok) {
            console.warn(
              `Failed to fetch data for ${city}: ${response.statusText}`,
            );
            return null;
          }
          const data: unknown = await response.json();
          return { city, ...AareDataSchema.parse(data) };
        });

        const results = await Promise.all(promises);
        return results.filter(Boolean);
      } catch (error) {
        console.error("Error fetching multiple cities data:", error);
        throw new Error("Failed to fetch multiple cities data");
      }
    }),
});

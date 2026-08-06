import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  generateCareerRoadmap,
  generateProjectBreakdown,
  generateReverseRoadmap,
} from "./pathforge.server";

const promptSchema = z.object({ prompt: z.string().trim().min(2).max(200) });

export const careerRoadmapFn = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => promptSchema.parse(input))
  .handler(async ({ data }) => generateCareerRoadmap(data.prompt));

export const reverseRoadmapFn = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => promptSchema.parse(input))
  .handler(async ({ data }) => generateReverseRoadmap(data.prompt));

export const projectBreakdownFn = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => promptSchema.parse(input))
  .handler(async ({ data }) => generateProjectBreakdown(data.prompt));
import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Projects
  projects: router({
    list: protectedProcedure.query(({ ctx }) =>
      db.getUserProjects(ctx.user.id)
    ),
    create: protectedProcedure
      .input(z.object({
        type: z.enum(["photo", "pdf", "book", "code", "design"]),
        title: z.string().min(1).max(255),
        description: z.string().optional(),
        content: z.string().optional(),
      }))
      .mutation(({ ctx, input }) =>
        db.createProject({
          userId: ctx.user.id,
          type: input.type,
          title: input.title,
          description: input.description,
          content: input.content,
          status: "draft",
        })
      ),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        content: z.string().optional(),
        status: z.enum(["draft", "completed", "archived"]).optional(),
      }))
      .mutation(({ input }) =>
        db.updateProject(input.id, input)
      ),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) =>
        db.deleteProject(input.id)
      ),
  }),

  // Credits
  credits: router({
    getBalance: protectedProcedure.query(({ ctx }) =>
      db.getUserCredits(ctx.user.id)
    ),
    deduct: protectedProcedure
      .input(z.object({
        amount: z.number().positive(),
        reason: z.string(),
      }))
      .mutation(({ ctx, input }) =>
        db.deductCredits(ctx.user.id, input.amount, input.reason)
      ),
    add: protectedProcedure
      .input(z.object({
        amount: z.number().positive(),
        reason: z.string(),
      }))
      .mutation(({ ctx, input }) =>
        db.addCredits(ctx.user.id, input.amount, input.reason)
      ),
  }),

  // Subscriptions
  subscriptions: router({
    getCurrent: protectedProcedure.query(({ ctx }) =>
      db.getUserSubscription(ctx.user.id)
    ),
    getPlans: publicProcedure.query(() => [
      {
        id: "free",
        name: "Free",
        monthlyCredits: 10,
        pricePerMonth: 0,
        features: ["10 credits/month", "1 project per tool", "Watermark on content"],
      },
      {
        id: "starter",
        name: "Starter",
        monthlyCredits: 100,
        pricePerMonth: 499,
        features: ["100 credits/month", "Unlimited projects", "No watermarks"],
      },
      {
        id: "pro",
        name: "Pro",
        monthlyCredits: 500,
        pricePerMonth: 1499,
        features: ["500 credits/month", "Priority generation", "API access"],
      },
      {
        id: "enterprise",
        name: "Enterprise",
        monthlyCredits: 2000,
        pricePerMonth: 4999,
        features: ["2000 credits/month", "Custom integrations", "Dedicated support"],
      },
    ]),
    subscribe: protectedProcedure
      .input(z.object({
        planId: z.enum(["free", "starter", "pro", "enterprise"]),
        billingCycle: z.enum(["monthly", "yearly"]),
      }))
      .mutation(({ ctx, input }) => {
        const plans: Record<string, { monthlyCredits: number; pricePerMonth: number }> = {
          free: { monthlyCredits: 10, pricePerMonth: 0 },
          starter: { monthlyCredits: 100, pricePerMonth: 499 },
          pro: { monthlyCredits: 500, pricePerMonth: 1499 },
          enterprise: { monthlyCredits: 2000, pricePerMonth: 4999 },
        };

        const plan = plans[input.planId];
        if (!plan) throw new Error("Invalid plan");

        return db.createOrUpdateSubscription({
          userId: ctx.user.id,
          plan: input.planId,
          monthlyCredits: plan.monthlyCredits,
          pricePerMonth: plan.pricePerMonth,
          billingCycle: input.billingCycle,
          status: "active",
        });
      }),
  }),

  // Transactions
  transactions: router({
    list: protectedProcedure
      .input(z.object({ limit: z.number().default(50) }))
      .query(({ ctx, input }) =>
        db.getUserTransactions(ctx.user.id, input.limit)
      ),
  }),
});

export type AppRouter = typeof appRouter;

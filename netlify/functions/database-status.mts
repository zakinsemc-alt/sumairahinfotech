import type { Config } from "@netlify/functions";
import { sql } from "drizzle-orm";
import { db } from "../../db/index.js";
import { inquiries, services, newsletterSubscribers } from "../../db/schema.js";

export default async (req: Request) => {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  };

  try {
    const [inquiryStats] = await db
      .select({ count: sql`count(*)::int` })
      .from(inquiries);

    const [servicesStats] = await db
      .select({ count: sql`count(*)::int` })
      .from(services);

    const [subscribersStats] = await db
      .select({ count: sql`count(*)::int` })
      .from(newsletterSubscribers);

    return new Response(
      JSON.stringify({
        status: "healthy",
        connected: true,
        database: "Netlify Managed Postgres",
        engine: "Drizzle ORM",
        tables: {
          inquiries: inquiryStats?.count ?? 0,
          services: servicesStats?.count ?? 0,
          newsletter_subscribers: subscribersStats?.count ?? 0,
        },
        timestamp: new Date().toISOString(),
      }),
      { status: 200, headers }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({
        status: "error",
        connected: false,
        error: error.message || "Database connection error",
        timestamp: new Date().toISOString(),
      }),
      { status: 500, headers }
    );
  }
};

export const config: Config = {
  path: ["/api/database-status", "/.netlify/functions/database-status"],
};

import type { Config, Context } from "@netlify/functions";
import { desc } from "drizzle-orm";
import { db } from "../../db/index.js";
import { inquiries } from "../../db/schema.js";

export default async (req: Request, context: Context) => {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }

  if (req.method === "GET") {
    try {
      const allInquiries = await db
        .select()
        .from(inquiries)
        .orderBy(desc(inquiries.createdAt))
        .limit(100);

      return new Response(
        JSON.stringify({
          success: true,
          count: allInquiries.length,
          inquiries: allInquiries,
        }),
        { status: 200, headers }
      );
    } catch (error: any) {
      console.error("Failed to fetch inquiries:", error);
      return new Response(
        JSON.stringify({
          success: false,
          error: error.message || "Database query failed",
        }),
        { status: 500, headers }
      );
    }
  }

  if (req.method === "POST") {
    try {
      const data = await req.json();
      const { fullName, phoneNumber, email, service, message, source } = data;

      if (!fullName || !phoneNumber || !service) {
        return new Response(
          JSON.stringify({
            success: false,
            error: "Full name, phone number, and service are required.",
          }),
          { status: 400, headers }
        );
      }

      const [inserted] = await db
        .insert(inquiries)
        .values({
          fullName: String(fullName).trim(),
          phoneNumber: String(phoneNumber).trim(),
          email: email ? String(email).trim() : null,
          service: String(service).trim(),
          message: message ? String(message).trim() : null,
          source: source ? String(source).trim() : "quote_form",
          status: "new",
        })
        .returning();

      return new Response(
        JSON.stringify({
          success: true,
          message: "Inquiry successfully recorded in database.",
          inquiry: inserted,
        }),
        { status: 201, headers }
      );
    } catch (error: any) {
      console.error("Failed to insert inquiry:", error);
      return new Response(
        JSON.stringify({
          success: false,
          error: error.message || "Failed to save inquiry to database.",
        }),
        { status: 500, headers }
      );
    }
  }

  return new Response("Method not allowed", { status: 405, headers });
};

export const config: Config = {
  path: ["/api/inquiries", "/.netlify/functions/inquiries"],
};

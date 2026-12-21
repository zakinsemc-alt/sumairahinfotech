CREATE TABLE "inquiries" (
	"id" serial PRIMARY KEY,
	"full_name" text NOT NULL,
	"phone_number" text NOT NULL,
	"email" text,
	"service" text NOT NULL,
	"message" text,
	"source" text DEFAULT 'quote_form',
	"status" text DEFAULT 'new',
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "newsletter_subscribers" (
	"id" serial PRIMARY KEY,
	"email" text NOT NULL UNIQUE,
	"subscribed_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "services" (
	"id" serial PRIMARY KEY,
	"slug" text NOT NULL UNIQUE,
	"title" text NOT NULL,
	"category" text NOT NULL,
	"description" text,
	"is_active" integer DEFAULT 1,
	"created_at" timestamp DEFAULT now()
);

import express from "express";
import path from "path";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);

  // Body parser middleware
  app.use(express.json());

  // API Route: Handle room booking and email dispatching via FormSubmit.co proxy
  app.post("/api/booking", async (req, res) => {
    try {
      const {
        roomName,
        roomPrice,
        roomSize,
        guestName,
        guestEmail,
        guestPhone,
        checkInDate,
        checkOutDate,
        nights,
        totalRate,
        confirmationCode
      } = req.body;

      // Validate required fields
      if (!guestName || !guestEmail || !guestPhone || !roomName || !confirmationCode) {
        return res.status(400).json({
          error: "Missing required booking details."
        });
      }

      console.log(`\n--- [BOOKING SECURED - ${confirmationCode}] ---`);
      console.log(`Guest: ${guestName} (${guestEmail} | ${guestPhone})`);
      console.log(`Room: ${roomName} (${roomSize}) for ${nights} Nights`);
      console.log(`Rate: RF ${Number(roomPrice).toLocaleString()} per night - Total Rate: RF ${Number(totalRate).toLocaleString()}`);
      console.log(`-------------------------------------------------\n`);

      // Target hotel booking manager email
      const notificationEmail = process.env.NOTIFICATION_EMAIL || "manzicd99@gmail.com";

      // Dispatch booking via FormSubmit.co AJAX API
      const response = await fetch(`https://formsubmit.co/ajax/${notificationEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: `🏨 Direct Booking Securing: ${guestName} [${confirmationCode}]`,
          _replyto: guestEmail,
          "Confirmation Code": confirmationCode,
          "Room Category": roomName,
          "Room Size": roomSize,
          "Guest Full Name": guestName,
          "Guest Email": guestEmail,
          "Guest Phone Level": guestPhone,
          "Check-In Preference": `${checkInDate} (From 2:00 PM)`,
          "Check-Out Preference": `${checkOutDate} (Before 11:30 AM)`,
          "Duration of Stay": `${nights} Night${nights > 1 ? "s" : ""}`,
          "Invoice Due on Arrival": `RF ${Number(totalRate).toLocaleString()}`,
          "Airport Pickup Coord": "Enquired Shuttle VIP Transfer",
          "Booking Verification Indicator": "Hotel Booking Engine Automated Secure Post"
        })
      });

      if (!response.ok) {
        throw new Error(`FormSubmit.co returned status code ${response.status}`);
      }

      const result = await response.json();
      console.log(`[BOOKING ENGINE] FormSubmit.co API response:`, result);

      return res.json({
        success: true,
        mode: "formsubmit",
        message: `Direct booking forward code ${confirmationCode} processed successfully to FormSubmit.co!`,
        data: result
      });
    } catch (error: any) {
      console.error("[BOOKING ENGINE] Error forwarding to FormSubmit.co:", error);
      return res.status(500).json({
        error: "FormSubmit direct booking connection error.",
        message: error?.message || "Unknown error occurring on server."
      });
    }
  });

  // Vite middleware setup for assets/routing
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SERVER] Express Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();

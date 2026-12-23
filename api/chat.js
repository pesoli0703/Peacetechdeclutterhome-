// Vercel Serverless Function: /api/chat
// Secure AI Receptionist powered by Gemini API with live inventory context.
// Set GEMINI_API_KEY in Vercel -> Project Settings -> Environment Variables.

const WHATSAPP_NUMBER = "2348109615982";

function buildFallbackReply(message, items) {
  const q = String(message || "").toLowerCase();
  const available = Array.isArray(items)
    ? items.filter((i) => i.condition !== "Sold")
    : [];

  if (/whatsapp|call|phone|contact|number|reach/.test(q)) {
    return `You can chat directly with us on WhatsApp at **0810 961 5982** (https://wa.me/${WHATSAPP_NUMBER}) to confirm pricing, availability, and pickup details.`;
  }

  if (/inspect|location|pickup|deliver|address|lagos|where/.test(q)) {
    return `All items are available for inspection and testing before pickup in Lagos. Message us on WhatsApp at **0810 961 5982** to book an inspection time and get the pickup location.`;
  }

  const words = q.split(/\s+/).filter((w) => w.length > 2);
  const matches = available.filter((item) => {
    const hay = `${item.title} ${item.category} ${item.description}`.toLowerCase();
    return words.some((w) => hay.includes(w));
  });

  if (matches.length > 0) {
    const list = matches
      .slice(0, 4)
      .map((m) => `• ${m.title}${m.price ? ` (${m.price})` : " (ask for price)"}`)
      .join("\n");
    return `Here is what we currently have available:\n${list}\n\nWant to check price or reserve one? Tap **Chat on WhatsApp** below (**0810 961 5982**).`;
  }

  return `Welcome to PeaceTech Declutter Home! We currently have **${available.length} available items** across Kitchen & Cooling, Laundry & Home, Furniture & Beds, Electronics, and Other.\n\nAsk me about any item (like *freezer*, *sofa*, *fridge*, *TV*, or *AC*), or message us directly on WhatsApp at **0810 961 5982**.`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message, history = [], items = [] } = req.body || {};
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message is required" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(200).json({
        reply: buildFallbackReply(message, items),
        mode: "fallback"
      });
    }

    const inventorySummary = (Array.isArray(items) ? items : [])
      .filter((i) => i.condition !== "Sold")
      .map(
        (i) =>
          `- ${i.title} | Category: ${i.category} | Price: ${i.price || "Ask for price"} | ${i.description}`
      )
      .join("\n");

    const systemInstruction = `You are the friendly, concise AI Receptionist for PeaceTech Declutter Home (a Lagos-based pre-loved home appliances, furniture, and electronics store).
Rules:
- Only recommend items listed in the Live Inventory below. Never invent items or prices.
- If a price says "Ask for price", invite the customer to message WhatsApp at 0810 961 5982 (https://wa.me/${WHATSAPP_NUMBER}).
- Keep replies short, warm, and easy to read (2–4 sentences or short bullets).
- Remind customers they can inspect and test appliances before pickup.

Live Available Inventory:
${inventorySummary || "No available items listed right now."}`;

    const contents = [
      ...history.slice(-6).map((h) => ({
        role: h.role === "assistant" ? "model" : "user",
        parts: [{ text: String(h.text || "") }]
      })),
      { role: "user", parts: [{ text: message }] }
    ];

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: {
            temperature: 0.5,
            maxOutputTokens: 320
          }
        })
      }
    );

    if (!response.ok) {
      return res.status(200).json({
        reply: buildFallbackReply(message, items),
        mode: "fallback"
      });
    }

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      buildFallbackReply(message, items);

    return res.status(200).json({ reply, mode: "gemini" });
  } catch (err) {
    return res.status(200).json({
      reply: buildFallbackReply(req.body?.message || "", req.body?.items || []),
      mode: "fallback"
    });
  }
}

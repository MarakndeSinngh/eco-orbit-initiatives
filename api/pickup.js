export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  const endpoint = process.env.GOOGLE_APPS_SCRIPT_URL;
  const token = process.env.GOOGLE_APPS_SCRIPT_TOKEN;
  if (!endpoint || !token) {
    return res.status(503).json({
      ok: false,
      error: "Pickup form is not connected yet. Please contact Eco-Orbit by WhatsApp or email."
    });
  }

  try {
    const data = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    if (data.website) return res.status(200).json({ ok: true });
    const required = ["name", "company", "phone", "address", "wasteType", "quantity", "unit"];
    for (const key of required) {
      if (!String(data[key] || "").trim()) {
        return res.status(400).json({ ok: false, error: "Please complete all required fields." });
      }
    }
    const phone = String(data.phone).trim();
    if (!/^[0-9+() -]{8,18}$/.test(phone)) {
      return res.status(400).json({ ok: false, error: "Please enter a valid phone number." });
    }
    const quantity = Number(data.quantity);
    if (!Number.isFinite(quantity) || quantity <= 0) {
      return res.status(400).json({ ok: false, error: "Please enter a valid quantity greater than zero." });
    }

    const clean = value => String(value || "").trim().slice(0, 1500);
    const payload = {
      name: clean(data.name),
      company: clean(data.company),
      phone,
      email: clean(data.email),
      address: clean(data.address),
      wasteType: clean(data.wasteType),
      quantity,
      unit: clean(data.unit),
      preferredDate: clean(data.preferredDate),
      notes: clean(data.notes)
    };

    const url = new URL(endpoint);
    url.searchParams.set("token", token);
    const upstream = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow"
    });
    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok || !result.ok) {
      return res.status(502).json({ ok: false, error: "The request could not be saved. Please try again or contact us directly." });
    }
    return res.status(200).json({ ok: true, message: "Pickup request received." });
  } catch (error) {
    return res.status(500).json({ ok: false, error: "Unable to submit the request right now. Please contact us directly." });
  }
}

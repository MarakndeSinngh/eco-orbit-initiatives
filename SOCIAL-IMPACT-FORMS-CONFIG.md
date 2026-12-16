# Social Impact page — Google Forms configuration

The Social Impact page reads its three official destinations from `public/social-impact-forms.js`. This is the only file that needs editing when the real Google Forms URLs are supplied; the page markup and components do not need to change.

Replace the empty string for each key with its published Google Forms URL:

- `pickup`: E-Waste Pickup Form URL
- `changeMakers`: 100 Change Makers Form URL
- `schoolDrive`: Climate Superhero Drive Form URL

Only HTTPS URLs beginning with `https://docs.google.com/forms/` activate the corresponding CTA. Until then, the CTA remains visibly marked as pending and has no destination. Do not use unrelated or guessed forms.

## Form 1 — Schedule an E-Waste Pickup

1. Full Name (Short Answer)
2. Phone / WhatsApp Number (Short Answer)
3. Complete Pickup Address (Paragraph)
4. Type of E-Waste (Checkboxes: Old Phones, Chargers/Wires, Laptops/PC, Kitchen Appliances, Batteries, Other)
5. Approximate Weight (Multiple Choice: 1–5 kg, 5–20 kg, 20+ kg)
6. Preferred Date & Time for Pickup (Short Answer / Date)

## Form 2 — Join the 100 Change Makers Program

1. Full Name (Short Answer)
2. Age & Gender (Short Answer)
3. Phone / WhatsApp Number & Email (Short Answer)
4. City & Locality (Short Answer)
5. Current Profession (Multiple Choice: Student, Homemaker, Working Professional, Educator, Business)
6. Why do you want to join The Eco Orbit Initiative? (Paragraph)

## Form 3 — Organize a Climate Superhero Drive

1. Name of School / Organization (Short Answer)
2. Contact Person Name & Designation (Principal / Teacher / HR)
3. Phone / WhatsApp Number (Short Answer)
4. School / Office Address (Paragraph)
5. Approximate Number of Students / Employees (Short Answer)
6. Preferred Month / Week for the Drive (Short Answer)

Source: `Eco_Orbit_Social_Impact_Website_Content.pdf`, page 4.

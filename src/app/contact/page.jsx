import ContactView from "./ContactView";

export const metadata = {
  title: "Contact us | Hissab 360",
  description:
    "Talk to the Hissab 360 team about pricing, a product demo, support or partnerships.",
};

export default async function ContactPage({ searchParams }) {
  const q = (await searchParams) || {};
  const one = (v) => (Array.isArray(v) ? v[0] : v) || "";
  return (
    <ContactView
      topic={one(q.topic).slice(0, 30)}
      plan={one(q.plan).replace(/[^\w -]/g, "").slice(0, 50)}
    />
  );
}

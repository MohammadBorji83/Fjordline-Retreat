import { Action } from "@/components/ui";
export default function NotFound() {
  return (
    <section className="wrap lead">
      <h1>Off the map.</h1>
      <p>We couldn’t find that page.</p>
      <Action href="/">Back to Fjordline</Action>
    </section>
  );
}

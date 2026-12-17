import { Action, Intro } from "@/components/shared";
export const metadata = {
  title: "404 | Swap Tech",
  description: "Return to the homepage.",
};
export default function Missing() {
  return (
    <>
      <Intro
        title="Page not found"
        label="404"
        text="The address may have changed. Let’s get you back to familiar ground."
      />
      <div className="wrap py-12">
        <Action href="/">Back home</Action>
      </div>
    </>
  );
}

import { useFetcher } from "react-router";
import type { Route } from "./+types/personal-information-v2";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const title = formData.get("title") as string;
  return { title, description: "This is a description" };
}

export default function PersonalInformationV2() {
  const fetcher = useFetcher<typeof action>();

  return (
    <div>
      <h1>Personal Information V2</h1>
      {fetcher.state === "submitting" && <p>Submitting...</p>}
      <fetcher.Form method="post">
        <input className="border border-amber-50" type="text" name="title" />
        <button type="submit">Submit</button>
      </fetcher.Form>
      {fetcher.data ? <p>{fetcher.data.title} updated</p> : null}
    </div>
  );
}

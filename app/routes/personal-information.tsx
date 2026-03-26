import { Form, useNavigation } from "react-router";
import type { Route } from "./+types/personal-information";

export async function action({ request }: Route.ActionArgs) {
  let formData = await request.formData();
  let title = formData.get("title") as string;
  return { title, description: "This is a description" };
}

export default function PersonalInformation({
  actionData,
}: Route.ComponentProps) {
  let navigation = useNavigation();

  return (
    <div>
      <h1>Personal information</h1>
      {navigation.state === "submitting" && <p>Submitting...</p>}
      <Form method="post">
        <input className="border border-amber-50" type="text" name="title" />
        <button type="submit">Submit</button>
      </Form>
      {actionData ? <p>{actionData.title} updated</p> : null}
    </div>
  );
}

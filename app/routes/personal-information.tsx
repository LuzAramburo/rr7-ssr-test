import { redirect, useNavigation, useSubmit } from "react-router";
import type { Route } from "./+types/personal-information";
import { useFormStore } from "~/store";
import { flowCookie } from "~/cookies.server";

export async function loader({ request }: Route.LoaderArgs) {
  const cookieHeader = request.headers.get("Cookie");
  const cookie = await flowCookie.parse(cookieHeader);
  if (!cookie?.flowId) {
    throw redirect("/");
  }
  return null;
}

export async function action({ request }: Route.ActionArgs) {
  let formData = await request.formData();
  let title = formData.get("title") as string;
  return redirect("/otp");
}

export default function PersonalInformation() {
  const navigation = useNavigation();
  const submit = useSubmit();
  const setTitle = useFormStore((s) => s.setTitle);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setTitle(formData.get("title") as string);
    submit(e.currentTarget);
  }

  const isSubmitting = navigation.state === "submitting";

  return (
    <div>
      <h1>Personal information</h1>
      <form method="post" onSubmit={handleSubmit}>
        <input className="border border-amber-50" type="text" name="title" />
        <button disabled={isSubmitting} type="submit">{isSubmitting ? "submit" : "submitting"}</button>
      </form>
    </div>
  );
}

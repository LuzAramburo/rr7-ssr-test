import { redirect, Outlet, useMatches } from "react-router";
import type { Route } from "./+types/home";
import { flowCookie } from "~/cookies.server";
import Modal from "~/components/Modal";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const name = formData.get("name") as string;
  const cookieHeader = request.headers.get("Cookie");
  const cookie = (await flowCookie.parse(cookieHeader)) ?? {};
  cookie.flowId = cookie.flowId ?? crypto.randomUUID();
  return redirect("/flow/personal-information", {
    headers: { "Set-Cookie": await flowCookie.serialize(cookie) },
  });
}

export async function loader() {
  console.log("home loader");
  return null;
}

export default function Home() {
  const matches = useMatches();
  const isChildRouteActive = matches.length > 2;

  return (
    <div>
      <h1>Welcome</h1>
      <form method="post">
        <input className="border border-amber-50" type="text" name="name" />
        <button type="submit">Submit</button>
      </form>
      {isChildRouteActive ? (
        <Modal>
          <Outlet />
        </Modal>
      ) : (
        <Outlet />
      )}
    </div>
  );
}

import type { Route } from "./+types/otp";
import Modal from "~/components/Modal";
import { useState } from "react";
import { redirect } from "react-router";
import { useFormStore } from "~/store";
import { flowCookie } from "~/cookies.server";

export async function loader({ request }: Route.LoaderArgs) {
  const cookieHeader = request.headers.get("Cookie");
  const cookie = await flowCookie.parse(cookieHeader);
  if (!cookie?.flowId) {
    throw redirect("/");
  }
  return {
    code: "123456",
  };
}

export default function Otp({ loaderData }: Route.ComponentProps) {
  const { code } = loaderData;
  const title = useFormStore((s) => s.title);
  const [inputValue, setInputValue] = useState("");

  return (
    <Modal>
      <h1>OTP</h1>
      <p>Title: {title}</p>
      <p>{code}</p>
      <input
        className="border border-gray-400"
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <p>Is {inputValue === code ? "valid" : "invalid"}</p>
    </Modal>
  );
}

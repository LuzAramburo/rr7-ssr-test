import type { Route } from "./+types/otp";
import { useState } from "react";
import { useFormStore } from "~/store";

export async function loader({ params }: Route.LoaderArgs) {
  return {
    code: "123456",
  };
}

export default function Otp({ loaderData }: Route.ComponentProps) {
  const { code } = loaderData;
  const title = useFormStore((s) => s.title);
  const [inputValue, setInputValue] = useState("");

  return (
    <div>
      <h1>OTP</h1>
      <p>Title: {title}</p>
      <p>{code}</p>
      <input
        className="border border-amber-50"
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <p>Is {inputValue === code ? "valid" : "invalid"}</p>
    </div>
  );
}

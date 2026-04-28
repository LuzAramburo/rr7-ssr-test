import { Outlet, useMatches } from "react-router";
import Modal from "~/components/Modal";

export async function loader() {
  console.log("dashboard loader");
  return null;
}

export default function Dashboard() {
  const matches = useMatches();
  const isChildRouteActive = matches.length > 2;

  return (
    <div>
      <h1>Dashboard</h1>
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
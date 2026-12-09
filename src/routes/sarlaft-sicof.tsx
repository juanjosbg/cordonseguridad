import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/sarlaft-sicof")({
  beforeLoad: () => {
    throw redirect({ to: "/sarlaft-ptee", statusCode: 301 });
  },
});

import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const res = await supabase.auth.getUser().catch(() => null);
    const user = res?.data?.user;
    if (!user) {
      throw redirect({ to: "/auth", search: { next: location?.href ?? "/" } });
    }
    return { user };
  },
  component: () => <Outlet />,
});

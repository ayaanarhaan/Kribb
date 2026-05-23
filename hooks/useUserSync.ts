import { useUserStore } from "@/store/useStore";
import { useUser } from "@clerk/expo";
import { useEffect } from "react";
import { useSupaBase } from "./useSupaBase";

export const useUserSync = () => {
  const { user } = useUser();
  const setIsAdmin = useUserStore((state) => state.setIsAdmin);
  const authSupaBase = useSupaBase();

  useEffect(() => {
    if (!user) {
      setIsAdmin(false);
      return;
    }
    syncUser();
  }, [user]);

  const syncUser = async () => {
    const { data } = await authSupaBase
      .from("users")
      .select("clerk_id,is_admin")
      .eq("clerk_id", user!.id)
      .single();
    if (data) {
      setIsAdmin(data.is_admin ?? false);
      return;
    }

    if (!user?.emailAddresses || user.emailAddresses.length === 0) {
      console.warn("No email address found for user");
      return;
    }

    const { data: newUser } = await authSupaBase
      .from("users")
      .insert({
        clerk_id: user!.id,
        email: user.emailAddresses[0].emailAddress,
        first_name: user!.firstName,
        last_name: user!.lastName,
        avatar_url: user!.imageUrl,
      })
      .select("is_admin")
      .single();

    setIsAdmin(newUser?.is_admin ?? false);
  };
};

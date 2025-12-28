import { userState } from "@/state";
import { useAtomValue } from "jotai";
import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

export const AuthGuard = () => {
  const user = useAtomValue(userState);
  const navigate = useNavigate();

  useEffect(() => {
    // Kiểm tra logic user existence
    if (!user || !user.userInfo.id) {
      // Redirect hoặc show login prompt
      navigate("/");
    }
  }, [user, navigate]);

  if (!user || !user.userInfo.id) return null; // Render nothing
  return <Outlet />;
};

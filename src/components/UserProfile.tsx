import { useEffect, useState } from "react";
import { fetchUser, buildUserDebugMessage, UserDTO } from "../api/client";


function mapUser(raw: UserDTO) {
  return {
    id: raw.user_id,
    displayName: raw.user_name,
    email: raw.email,
    active: raw.is_active,
  };
}

export default function UserProfile({ userId }: { userId: number }) {
  const [user, setUser] = useState<ReturnType<typeof mapUser> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setUser(null);
    setError(null);

    fetchUser(userId)
      .then((raw) => {
        if (cancelled) return;
        setUser(mapUser(raw));
        console.log(buildUserDebugMessage(raw));
      })
      .catch(() => {
        if (!cancelled) setError("Unable to load user profile.");
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (error) return <div role="alert">{error}</div>;
  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <h2>{user.displayName}</h2>
      <p>{user.email}</p>
      <span>{user.active ? "Active" : "Inactive"}</span>
    </div>
  );
}

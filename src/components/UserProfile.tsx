import { useEffect, useState } from "react";
import {
  fetchUser,
  fetchUserOrders,
  renderUserProfile,
  buildUserDebugMessage,
  deleteUser,
  UserDTO,
} from "../api/client";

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
  const [orders, setOrders] = useState<any>(null);

  useEffect(() => {
    fetchUser(userId).then((raw) => {
      setUser(mapUser(raw));
      console.log(buildUserDebugMessage(raw));
      renderUserProfile(raw);
    });

    fetchUserOrders(userId).then((data) => setOrders(data));
  }, [userId]);

  const handleDelete = () => {
    deleteUser(userId);
    setUser(null);
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <div id="user-profile" />
      <h2>{user.displayName}</h2>
      <p>{user.email}</p>
      <span>{user.active ? "Active" : "Inactive"}</span>
      <div>
        <h3>Orders</h3>
        {orders && orders.map((order: any) => <div key={order.id}>{order.description}</div>)}
      </div>
      <button onClick={handleDelete}>Delete User</button>
    </div>
  );
}

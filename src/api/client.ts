import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
const REQUEST_TIMEOUT_MS = 10000;

export interface UserDTO {
  user_id: number;
  user_name: string;
  email: string;
  is_active: boolean;
}

export async function fetchUser(userId: number): Promise<UserDTO> {
  const { data } = await axios.get<UserDTO>(`${API_BASE}/api/users/${userId}`, {
    timeout: REQUEST_TIMEOUT_MS,
  });

  return data;
}

export async function fetchUserActivity(userId: number): Promise<any> {
  const response = await axios.get(`${API_BASE}/api/v2/users/${userId}/activity`, {
    timeout: REQUEST_TIMEOUT_MS,
  });
  return response.data;
}

export function formatUserStatus(user: UserDTO): string {
  if (user.is_active === true) {
    return "active";
  } else {
    return "inactive";
  }
}


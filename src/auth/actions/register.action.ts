import { tesloApi } from "@/api/testloApi";
import type { AuthResponse } from "../interfaces/auth.response";

interface Props {
  fullName: string;
  email: string;
  password: string;
}

export const registerAction = async (data: Props): Promise<AuthResponse> => {
  const { fullName, email, password } = data;

  if (!fullName || !email || !password) throw new Error("Values are empty");

  try {
    const { data } = await tesloApi.post("/auth/register", {
      fullName,
      email,
      password,
    });

    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

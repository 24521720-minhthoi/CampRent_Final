import axiosInstance from "@/lib/axiosInstance";

export interface Promotion {
  id: number;
  name: string;
  code: string | null;
  type: "percent" | "fixed" | "bogo";
  value: number;
  min_order_value: number;
  usage_limit: number | null;
  per_user_limit: number | null;
  start_date: string | null;
  end_date: string | null;
}

export const getPromotions = async (): Promise<Promotion[]> => {
  const response = await axiosInstance.get(
    `${process.env.NEXT_PUBLIC_API_URL}/promotions`,
    { params: { active_only: 1 } }
  );
  return response.data.data;
};

import axiosInstance from "@/lib/axiosInstance";
import { CheckoutByCardResponse } from "@/lib/response";

export const checkoutByCard = async ({
  address,
  promotionCode,
}: {
  address: string;
  promotionCode?: string;
}): Promise<CheckoutByCardResponse> => {
  const response = await axiosInstance.post("/checkout/card", {
    address,
    promotion_code:
      promotionCode && promotionCode !== "none" ? promotionCode : undefined,
  });
  return response.data;
};

export const checkoutByCash = async ({
  address,
  promotionCode,
}: {
  address: string;
  promotionCode?: string;
}): Promise<{ message: string; order_id: string }> => {
  const response = await axiosInstance.post("/checkout/cash", {
    address,
    promotion_code:
      promotionCode && promotionCode !== "none" ? promotionCode : undefined,
  });
  return response.data;
};

export const checkoutByBankTransfer = async ({
  address,
  promotionCode,
}: {
  address: string;
  promotionCode?: string;
}): Promise<{
  message: string;
  order_id: string;
  pricing: any;
  bank_info: {
    bank_id: string;
    account_number: string;
    account_name: string;
    transfer_content: string;
    amount: number;
  };
}> => {
  const response = await axiosInstance.post("/checkout/bank-transfer", {
    address,
    promotion_code:
      promotionCode && promotionCode !== "none" ? promotionCode : undefined,
  });
  return response.data;
};

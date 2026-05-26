import { BankTransferQR } from "@/components/checkout/bank-transfer-qr";

interface Props {
  params: Promise<{ orderId: string }>;
  searchParams: Promise<{
    bank_id?: string;
    account?: string;
    name?: string;
    content?: string;
    amount?: string;
  }>;
}

export default async function BankTransferPage({ params, searchParams }: Props) {
  const { orderId } = await params;
  const sp = await searchParams;

  return (
    <div className="container mx-auto px-4 py-12 max-w-lg">
      <BankTransferQR
        orderId={orderId}
        bankId={sp.bank_id ?? "MB"}
        accountNumber={sp.account ?? ""}
        accountName={sp.name ?? "CAMPRENT"}
        transferContent={sp.content ?? `CAMPRENT ${orderId}`}
        amount={Number(sp.amount ?? 0)}
      />
    </div>
  );
}

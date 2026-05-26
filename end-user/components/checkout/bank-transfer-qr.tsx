"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, Copy, ArrowRight } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";

interface BankTransferQRProps {
  orderId: string;
  bankId: string;
  accountNumber: string;
  accountName: string;
  transferContent: string;
  amount: number;
}

const BANK_NAMES: Record<string, string> = {
  MB: "MBBank (Quân đội)",
  VCB: "Vietcombank",
  TCB: "Techcombank",
  ACB: "ACB",
  TPB: "TPBank",
  VPB: "VPBank",
  BIDV: "BIDV",
  VTB: "VietinBank",
  STB: "Sacombank",
  MSB: "MSB",
  OCB: "OCB",
  SHB: "SHB",
  HDB: "HDBank",
  VIB: "VIB",
};

export function BankTransferQR({
  orderId,
  bankId,
  accountNumber,
  accountName,
  transferContent,
  amount,
}: BankTransferQRProps) {
  const router = useRouter();
  const [paid, setPaid] = useState(false);

  const qrUrl = `https://img.vietqr.io/image/${bankId}-${accountNumber}-compact2.png?amount=${amount}&addInfo=${encodeURIComponent(transferContent)}&accountName=${encodeURIComponent(accountName)}`;

  const copy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`Đã copy ${label}`);
  };

  const bankName = BANK_NAMES[bankId.toUpperCase()] ?? bankId;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-2">
          <svg className="w-7 h-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold">Thanh toán chuyển khoản</h1>
        <p className="text-muted-foreground text-sm">
          Đơn hàng #{orderId} — Quét mã QR hoặc chuyển khoản thủ công
        </p>
        <Badge variant="secondary" className="text-amber-600 bg-amber-50 dark:bg-amber-900/20 border-amber-200">
          Chờ xác nhận thanh toán
        </Badge>
      </div>

      {/* QR Code */}
      <Card className="rounded-2xl border-0 bg-background/60 backdrop-blur">
        <CardHeader className="pb-3">
          <CardTitle className="text-base text-center">Quét mã QR bằng app ngân hàng</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <div className="p-3 bg-white rounded-2xl shadow-sm border">
            <img
              src={qrUrl}
              alt="VietQR Payment"
              className="w-56 h-56 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/file.svg";
              }}
            />
          </div>
          <p className="text-xs text-muted-foreground text-center">
            Hỗ trợ tất cả app ngân hàng Việt Nam (MB, VCB, TCB, BIDV…)
          </p>
        </CardContent>
      </Card>

      {/* Bank Info */}
      <Card className="rounded-2xl border-0 bg-background/60 backdrop-blur">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Thông tin chuyển khoản</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <InfoRow label="Ngân hàng" value={bankName} />
          <Separator />
          <InfoRow
            label="Số tài khoản"
            value={accountNumber}
            onCopy={() => copy(accountNumber, "số tài khoản")}
          />
          <Separator />
          <InfoRow label="Chủ tài khoản" value={accountName} />
          <Separator />
          <InfoRow
            label="Số tiền"
            value={formatCurrency(amount)}
            highlight
            onCopy={() => copy(String(amount), "số tiền")}
          />
          <Separator />
          <InfoRow
            label="Nội dung CK"
            value={transferContent}
            highlight
            onCopy={() => copy(transferContent, "nội dung chuyển khoản")}
          />
        </CardContent>
      </Card>

      {/* Notice */}
      <div className="rounded-2xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 p-4 space-y-1.5">
        <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">Lưu ý quan trọng</p>
        <ul className="text-xs text-amber-700/80 dark:text-amber-400/80 space-y-1 list-disc list-inside">
          <li>Nhập đúng nội dung chuyển khoản <strong>{transferContent}</strong></li>
          <li>Đơn hàng sẽ được xác nhận trong vòng <strong>1–4 giờ</strong> sau khi nhận tiền</li>
          <li>Bạn sẽ nhận email xác nhận khi đơn hàng được duyệt</li>
        </ul>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        {!paid ? (
          <Button
            className="w-full rounded-2xl"
            onClick={() => setPaid(true)}
          >
            <CheckCircle2 className="mr-2 h-4 w-4" />
            Tôi đã chuyển khoản xong
          </Button>
        ) : (
          <div className="rounded-2xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 p-4 text-center space-y-2">
            <CheckCircle2 className="h-8 w-8 text-green-500 mx-auto" />
            <p className="font-semibold text-green-700 dark:text-green-400">Cảm ơn bạn đã chuyển khoản!</p>
            <p className="text-xs text-muted-foreground">Chúng tôi sẽ xác nhận và giao hàng sớm nhất có thể.</p>
          </div>
        )}

        <Button
          variant="outline"
          className="w-full rounded-2xl bg-transparent"
          onClick={() => router.push(`/orders/${orderId}`)}
        >
          Xem đơn hàng
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  highlight,
  onCopy,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  onCopy?: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-muted-foreground shrink-0">{label}</span>
      <div className="flex items-center gap-2 min-w-0">
        <span className={`text-sm font-medium truncate ${highlight ? "text-primary font-semibold" : ""}`}>
          {value}
        </span>
        {onCopy && (
          <button
            onClick={onCopy}
            className="shrink-0 p-1 rounded-lg hover:bg-muted transition-colors"
            title="Copy"
          >
            <Copy className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        )}
      </div>
    </div>
  );
}

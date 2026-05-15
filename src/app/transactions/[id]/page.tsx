import { DetailForm } from "@/components/DetailForm";

export default async function TransactionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <DetailForm id={id} />;
}

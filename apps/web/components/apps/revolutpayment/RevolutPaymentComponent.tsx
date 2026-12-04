"use client";

import { useLocale } from "@calcom/lib/hooks/useLocale";
import { Button } from "@calcom/ui/components/button";
import { z } from "zod";

const revolutPaymentDataSchema = z.object({
  checkout_url: z.string().url(),
});

interface IRevolutPaymentComponentProps {
  payment: {
    data: unknown;
  };
}

export const RevolutPaymentComponent = (props: IRevolutPaymentComponentProps) => {
  const { t } = useLocale();
  const parsedData = revolutPaymentDataSchema.safeParse(props.payment.data);

  if (!parsedData.success) {
    return <p className="mt-3 text-center text-default">{t("something_went_wrong")}</p>;
  }

  return (
    <div className="mt-4 text-center">
      <Button href={parsedData.data.checkout_url}>{t("pay_now")}</Button>
    </div>
  );
};

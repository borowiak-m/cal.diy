import {
  currencyOptions,
  currencySymbols,
  isAcceptedCurrencyCode,
} from "@calcom/app-store/paypal/lib/currencyOptions";
import type { EventTypeAppSettingsComponent } from "@calcom/app-store/types";
import {
  convertFromSmallestToPresentableCurrencyUnit,
  convertToSmallestCurrencyUnit,
} from "@calcom/lib/currencyConversions";
import { useLocale } from "@calcom/lib/hooks/useLocale";
import { RefundPolicy } from "@calcom/lib/payment/types";
import classNames from "@calcom/ui/classNames";
import { Alert } from "@calcom/ui/components/alert";
import { Select, TextField } from "@calcom/ui/components/form";
import { RadioField } from "@calcom/ui/components/radio";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { useEffect, useState } from "react";
import { paymentOptions } from "../zod";

const EventTypeAppSettingsInterface: EventTypeAppSettingsComponent = ({
  getAppData,
  setAppData,
  eventType,
  disabled,
}) => {
  const { t } = useLocale();
  const price = getAppData("price");
  const currency = getAppData("currency") || currencyOptions[0].value;
  const [selectedCurrency, setSelectedCurrency] = useState(
    currencyOptions.find((c) => c.value === currency) || currencyOptions[0]
  );
  const [currencySymbol, setCurrencySymbol] = useState(
    isAcceptedCurrencyCode(currency) ? currencySymbols[currency] : ""
  );
  const requirePayment = getAppData("enabled");
  const recurringEventDefined = eventType.recurringEvent?.count !== undefined;

  const refundDayOptions = [
    { value: 0, label: t("business_days") },
    { value: 1, label: t("calendar_days") },
  ];
  const selectedRefundDayOption = refundDayOptions.find(
    (option) => option.value === (getAppData("refundCountCalendarDays") === true ? 1 : 0)
  );

  useEffect(() => {
    if (requirePayment) {
      if (!getAppData("currency")) {
        setAppData("currency", currencyOptions[0].value);
      }
      if (!getAppData("paymentOption")) {
        setAppData("paymentOption", paymentOptions[0].value);
      }
    }
    if (!getAppData("refundPolicy")) {
      setAppData("refundPolicy", RefundPolicy.NEVER);
    }
  }, [requirePayment, getAppData, setAppData]);

  if (recurringEventDefined) {
    return <Alert className="mt-2" severity="warning" title={t("warning_recurring_event_payment")} />;
  }

  if (!requirePayment) {
    return null;
  }

  return (
    <>
      <div className="mt-4 block items-center justify-start sm:flex sm:space-x-2">
        <TextField
          data-testid="revolutpayment-price-input"
          label={t("price")}
          className="h-[38px]"
          addOnLeading={selectedCurrency.value ? currencySymbol : ""}
          addOnSuffix={currency.toUpperCase()}
          addOnClassname="h-[38px]"
          step="0.01"
          min="0.5"
          type="number"
          required
          placeholder="Price"
          disabled={disabled}
          onChange={(e) => {
            setAppData("price", convertToSmallestCurrencyUnit(Number(e.target.value), currency));
            if (selectedCurrency) {
              setAppData("currency", selectedCurrency.value);
            }
          }}
          value={price > 0 ? convertFromSmallestToPresentableCurrencyUnit(price, currency) : undefined}
        />
      </div>
      <div className="mt-5 w-60">
        <label className="mb-1 block font-medium text-default text-sm" htmlFor="currency">
          {t("currency")}
        </label>
        <Select
          data-testid="revolutpayment-currency-select"
          variant="default"
          options={currencyOptions}
          value={selectedCurrency}
          className="text-black"
          defaultValue={selectedCurrency}
          onChange={(e) => {
            if (e) {
              setSelectedCurrency(e);
              setCurrencySymbol(isAcceptedCurrencyCode(e.value) ? currencySymbols[e.value] : "");
              setAppData("currency", e.value);
            }
          }}
        />
      </div>
      <div className="mt-4 w-full">
        <label className="mb-1 block font-medium text-default text-sm">{t("refund_policy")}</label>
        <RadioGroup.Root
          disabled={disabled}
          defaultValue="never"
          className="stack-y-2 flex flex-col"
          value={getAppData("refundPolicy")}
          onValueChange={(val) => {
            setAppData("refundPolicy", val);
            if (val !== RefundPolicy.DAYS) {
              setAppData("refundDaysCount", undefined);
              setAppData("refundCountCalendarDays", undefined);
            }
          }}>
          <RadioField className="w-fit" value={RefundPolicy.ALWAYS} label={t("always")} id="always" />
          <RadioField className="w-fit" value={RefundPolicy.NEVER} label={t("never")} id="never" />
          <div className={classNames("mb-2 flex flex-wrap items-center text-default text-sm")}>
            <RadioGroup.Item
              className="flex h-4 w-4 min-w-4 cursor-pointer items-center rounded-full border border-default bg-default focus:border-2 focus:outline-none ltr:mr-2 rtl:ml-2"
              value="days"
              id="days">
              <RadioGroup.Indicator className="relative flex h-4 w-4 items-center justify-center after:block after:h-2 after:w-2 after:rounded-full after:bg-inverted" />
            </RadioGroup.Item>
            <div className="flex items-center">
              <span className="ms-2 me-2">&nbsp;{t("if_cancelled")}</span>
              <TextField
                labelSrOnly
                type="number"
                className={classNames(
                  "my-0 block w-16 border-default text-sm [appearance:textfield] ltr:mr-2 rtl:ml-2"
                )}
                placeholder="2"
                disabled={disabled}
                min={0}
                defaultValue={getAppData("refundDaysCount")}
                required={getAppData("refundPolicy") === RefundPolicy.DAYS}
                value={getAppData("refundDaysCount") ?? ""}
                onChange={(e) => setAppData("refundDaysCount", parseInt(e.currentTarget.value, 10))}
              />
              <Select
                options={refundDayOptions}
                isSearchable={false}
                isDisabled={disabled}
                onChange={(option) => setAppData("refundCountCalendarDays", option?.value === 1)}
                value={selectedRefundDayOption}
                defaultValue={selectedRefundDayOption}
              />
              <span className="ms-2 me-2">&nbsp;{t("before")}</span>
            </div>
          </div>
        </RadioGroup.Root>
      </div>
    </>
  );
};

export default EventTypeAppSettingsInterface;

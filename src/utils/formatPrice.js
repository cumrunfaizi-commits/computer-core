// نرخ تبدیل نمایشی: هر ۱ پوند = ۱٬۰۰۰٬۰۰۰ ریال (فقط برای نمایش، قابل تغییر)
export const GBP_TO_RIAL = 1000000;

export function formatPrice(amount, language = "en") {
  const value = Number(amount) || 0;

  if (language === "fa") {
    const rial = Math.round(value * GBP_TO_RIAL);
    return `${new Intl.NumberFormat("fa-IR").format(rial)} ریال`;
  }

  return `£${value.toLocaleString()}`;
}

// فقط اعداد معمولی (مثل تعداد) را فارسی می‌کند
export function formatNumber(value, language = "en") {
  return language === "fa"
    ? new Intl.NumberFormat("fa-IR").format(Number(value) || 0)
    : Number(value || 0).toLocaleString();
}

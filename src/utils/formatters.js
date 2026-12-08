function groupThousandsDot(intValue) {
  return String(Math.round(Math.abs(intValue))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatRupiah(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || Math.round(num) === 0) {
    return 'Rp 0';
  }
  const sign = num < 0 ? '-' : '';
  return `${sign}Rp ${groupThousandsDot(num)}`;
}

export function formatCompactRupiah(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || Math.round(num) === 0) {
    return 'Rp 0';
  }
  const sign = num < 0 ? '-' : '';
  const abs = Math.abs(num);

  if (abs >= 1_000_000_000) {
    const m = abs / 1_000_000_000;
    const formatted = Number.isInteger(m)
      ? String(m)
      : m.toFixed(2).replace(/\.?0+$/, '').replace('.', ',');
    return `${sign}Rp ${formatted}M`;
  }
  if (abs >= 1_000_000) {
    const jt = abs / 1_000_000;
    const formatted = Number.isInteger(jt)
      ? String(jt)
      : jt.toFixed(1).replace(/\.0$/, '').replace('.', ',');
    return `${sign}Rp ${formatted}jt`;
  }
  if (abs >= 1_000) {
    return `${sign}Rp ${Math.round(abs / 1_000)}rb`;
  }
  return `${sign}Rp ${Math.round(abs)}`;
}

export function formatNumberId(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) {
    return '0';
  }
  const sign = num < 0 ? '-' : '';
  return `${sign}${groupThousandsDot(num)}`;
}

export function formatCompactNumber(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || num === 0) {
    return '0';
  }
  const sign = num < 0 ? '-' : '';
  const abs = Math.abs(num);
  if (abs >= 1_000) {
    const rb = abs / 1_000;
    const formatted = Number.isInteger(rb)
      ? String(rb)
      : rb.toFixed(1).replace(/\.0$/, '').replace('.', ',');
    return `${sign}${formatted}rb`;
  }
  return `${sign}${Math.round(abs)}`;
}

export function formatPercent(value, decimals = 1) {
  const num = Number(value);
  if (!Number.isFinite(num)) {
    return '0,0%';
  }
  return `${num.toFixed(decimals).replace('.', ',')}%`;
}

export function formatSignedPercent(value, decimals = 1) {
  const num = Number(value);
  if (!Number.isFinite(num)) {
    return '0,0%';
  }
  const sign = num > 0 ? '+' : '';
  return `${sign}${num.toFixed(decimals).replace('.', ',')}%`;
}

export function formatDecimalId(value, decimals = 2) {
  const num = Number(value);
  if (!Number.isFinite(num)) {
    return '0';
  }
  return num.toFixed(decimals).replace('.', ',');
}

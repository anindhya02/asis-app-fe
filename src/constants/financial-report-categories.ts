import type { FinancialReportCategoryOption } from '@/interfaces/financial-report.interface'

/**
 * Harus selaras dengan enum backend IncomeCategory + ExpenseCategory
 * dan label yang dipakai di laporan masuk / laporan keluar.
 */
export const FINANCIAL_REPORT_CATEGORY_OPTIONS: FinancialReportCategoryOption[] = [
  { id: 'DONASI',       label: 'Donasi',       type: 'INCOME' },
  { id: 'ZAKAT',        label: 'Zakat',         type: 'INCOME' },
  { id: 'INFAQ',        label: 'Infaq',         type: 'INCOME' },
  { id: 'LAIN_LAIN',    label: 'Lain-lain',     type: 'INCOME' },
  { id: 'OPERASIONAL',  label: 'Operasional',   type: 'EXPENSE' },
  { id: 'GAJI_HONOR',   label: 'Gaji & honor',  type: 'EXPENSE' },
  { id: 'PROGRAM',      label: 'Program',        type: 'EXPENSE' },
  { id: 'UTILITAS',     label: 'Utilitas',       type: 'EXPENSE' },
  { id: 'PEMELIHARAAN', label: 'Pemeliharaan',  type: 'EXPENSE' },
  { id: 'TRANSPORTASI', label: 'Transportasi',  type: 'EXPENSE' },
]

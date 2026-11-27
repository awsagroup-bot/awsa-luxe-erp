// js/auth/permissions.js
export const ROLES = {
  GENERAL_MANAGER: 'general_manager',
  INVENTORY_MANAGER: 'inventory_manager',
  FULFILLMENT: 'fulfillment',
  CASHIER: 'cashier',
  FINANCE_MANAGER: 'finance_manager',
  HR_MANAGER: 'hr_manager',
};

export const ROLE_LABELS = {
  general_manager: { ar: 'المدير العام', en: 'General Manager' },
  inventory_manager: { ar: 'مدير المخازن والبضاعة', en: 'Inventory Manager' },
  fulfillment: { ar: 'تجهيز الطلبات', en: 'Order Fulfillment' },
  cashier: { ar: 'الكاشير / نقاط البيع', en: 'Cashier / POS' },
  finance_manager: { ar: 'المدير المالي', en: 'Finance Manager' },
  hr_manager: { ar: 'الموارد البشرية', en: 'HR Manager' },
};

export const NAV_TABS = [
  { id: 'dashboard', labelAr: 'لوحة القيادة', labelEn: 'Dashboard', icon: '📊' },
  { id: 'inventory', labelAr: 'المنتجات والمخزون', labelEn: 'Products & Inventory', icon: '💄' },
  { id: 'fulfillment', labelAr: 'تجهيز الطلبات', labelEn: 'Order Fulfillment', icon: '📦' },
  { id: 'pos', labelAr: 'نقاط البيع / الكاشير', labelEn: 'POS / Cashier', icon: '🧾' },
  { id: 'finance', labelAr: 'المالية والتقارير', labelEn: 'Finance & Reports', icon: '💰' },
  { id: 'hr', labelAr: 'الموارد البشرية', labelEn: 'HR & Staff', icon: '👥' },
  { id: 'permissions', labelAr: 'الصلاحيات والوصول', labelEn: 'Permissions', icon: '🔐' },
];

export function getAllowedTabs(role) {
  switch (role) {
    case ROLES.GENERAL_MANAGER:
      return NAV_TABS.map((t) => t.id);
    case ROLES.INVENTORY_MANAGER:
      return ['inventory'];
    case ROLES.FULFILLMENT:
      return ['fulfillment'];
    case ROLES.CASHIER:
      return ['pos'];
    case ROLES.FINANCE_MANAGER:
      return ['finance'];
    case ROLES.HR_MANAGER:
      return ['hr'];
    default:
      return [];
  }
}

export function canViewDebts(role) {
  return role === ROLES.GENERAL_MANAGER;
}

export function canManagePermissions(role) {
  return role === ROLES.GENERAL_MANAGER;
}
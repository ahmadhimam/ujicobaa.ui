// Constants and utilities for tax form
export const JENIS_PENDATAAN_OPTIONS = [
  'Wajib Pajak'
];

export const BIDANG_USAHA_OPTIONS = [
  'Pribadi',
  'Badan Usaha'
];

export const NAMA_OBJEK_OPTIONS = [
  'PENDATAAN POTENSI PAJAK',
  'PBJT JASA PERHOTELAN',
  'PBJT MAKANAN DAN/ATAU MINUMAN',
  'PBJT JASA KESENIAN DAN HIBURAN',
  'PBJT TENAGA LISTRIK',
  'PBJT JASA PARKIR',
  'PAJAK REKLAME',
  'PAJAK MINERAL BUKAN LOGAM DAN BUATAN',
  'PAJAK AIR BAWAH TANAH'
];

export const RESTAURANT_LIST = [
  'FOODCOURT BRAVO',
  'HITS CHICKEN BRAVO',
  'ATAP CAFÉ CEPU',
  'JAVANILA',
  'HITS CHICKEN KETAPANG',
  'GACOAN CEPU',
  'CHICKEN CRUSH CEPU',
  'GEPREK SA\'I CEPU',
  'ROCKET KAPUR TULIS',
  'ROCKET RONGGOLAWE',
  'LOKAL KOPITIAM',
  'KOPINAN.CO',
  'YUMMIE BOX',
  'WARUNG MBOK PENYET',
  'NJAMUR',
  'KOPI REMPAH',
  'EYANG NINA',
  'NGEHOT',
  'KONG ZADA',
  'BAKSO SO\'OEN DAN MIE AYAM ZADA',
  'KURMA',
  'ADAS CAFE & EATERY',
  'OLIVE RESTO EATERY & COFFEE',
  'PT. BENGAWAN RITAIL MANDIRI (LUWES)',
  'AYAM GEPREK SA\'I 1',
  'ROCKET CHICKEN 2',
  'ROCKET CHICKEN 1',
  'AYAM GEPREK SA\'I 2',
  'DAHAYU COFFEE AND EATERY BLORA',
  'MIE GACOAN BLORA'
];

export const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

// Validation utilities
export const validateNIK = (nik: string): boolean => {
  return /^\d{16}$/.test(nik);
};

export const validateNPWP = (npwp: string): boolean => {
  return /^\d{15}$/.test(npwp);
};

export const validatePhone = (phone: string): boolean => {
  return /^08\d{8,12}$/.test(phone);
};

export const validatePostalCode = (code: string): boolean => {
  return /^\d{5}$/.test(code);
};

export const validateRTRW = (rtrw: string): boolean => {
  return /^\d{1,3}\/\d{1,3}$/.test(rtrw);
};

export const formatToUpperCase = (value: string): string => {
  return value.toUpperCase();
};

export const formatPhoneNumber = (value: string): string => {
  const numbers = value.replace(/\D/g, '');
  if (numbers.length === 0) return '';
  if (!numbers.startsWith('08')) {
    return '08' + numbers;
  }
  return numbers;
};

export const formatEmail = (value: string): string => {
  const username = value.replace('@gmail.com', '').toLowerCase();
  return username + '@gmail.com';
};
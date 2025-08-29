// Data storage utilities for managing form submissions
export interface TaxRegistrationData {
  id: string;
  timestamp: string;
  basicInfo: {
    tanggalPendataan: string;
    jenisPendataan: string;
    bidangUsaha: string;
  };
  pemilik: {
    nama: string;
    nik: string;
    npwp: string;
    alamat: string;
    rtRw: string;
    kelurahan: string;
    kecamatan: string;
    kabupaten: string;
    noTelp: string;
    email: string;
    kodePos: string;
  };
  penanggungJawab: {
    nama: string;
    nik: string;
    npwp: string;
    alamat: string;
    rtRw: string;
    kelurahan: string;
    kecamatan: string;
    kabupaten: string;
    noTelp: string;
    email: string;
    kodePos: string;
  };
  objekPajak: Array<{
    id: string;
    namaObjek: string;
    jenisPajak: string;
    jalan: string;
    kecamatanOp: string;
    kelurahanOp: string;
    tglDaftarOp: string;
  }>;
  penginputanObjek: {
    jenisObjek: string;
    tglDaftar: string;
    nama: string;
    jalan: string;
    rtRw: string;
    kecamatan: string;
    kelurahan: string;
    kabupaten: string;
    noTelp: string;
    kodePos: string;
    mediaSosial: {
      instagram?: string;
      facebook?: string;
      tiktok?: string;
    };
  };
}

export interface SalesReportData {
  id: string;
  timestamp: string;
  bulanPelaporan: string;
  tahunPelaporan: string;
  namaRestoran: string;
  petugasInput: string;
  dailySales: Array<{
    tanggal: number;
    buyers: Array<{
      pembeli: string;
      nominal: number;
    }>;
    totalHarian: number;
  }>;
  totalBulanan: number;
}

class DataStorage {
  private static TAX_REGISTRATION_KEY = 'tax_registrations';
  private static SALES_REPORT_KEY = 'sales_reports';

  // Tax Registration Methods
  static saveTaxRegistration(data: TaxRegistrationData): void {
    const existing = this.getTaxRegistrations();
    existing.push(data);
    localStorage.setItem(this.TAX_REGISTRATION_KEY, JSON.stringify(existing));
  }

  static getTaxRegistrations(): TaxRegistrationData[] {
    const data = localStorage.getItem(this.TAX_REGISTRATION_KEY);
    return data ? JSON.parse(data) : [];
  }

  // Sales Report Methods
  static saveSalesReport(data: SalesReportData): void {
    const existing = this.getSalesReports();
    existing.push(data);
    localStorage.setItem(this.SALES_REPORT_KEY, JSON.stringify(existing));
  }

  static getSalesReports(): SalesReportData[] {
    const data = localStorage.getItem(this.SALES_REPORT_KEY);
    return data ? JSON.parse(data) : [];
  }

  // Utility Methods
  static generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  static exportToExcel(data: Record<string, string | number>[], filename: string): void {
    // Simulate Excel export - in real app would use libraries like xlsx
    const csvContent = this.convertToCSV(data);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  private static convertToCSV(data: Record<string, string | number>[]): string {
    if (data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const csvRows = [
      headers.join(','),
      ...data.map(row => 
        headers.map(header => {
          const value = row[header];
          return typeof value === 'string' ? `"${value}"` : value;
        }).join(',')
      )
    ];
    
    return csvRows.join('\n');
  }
}

export default DataStorage;
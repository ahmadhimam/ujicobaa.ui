import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Download } from 'lucide-react';
import CaptchaVerification from '@/components/CaptchaVerification';
import DataStorage, { SalesReportData } from '@/lib/dataStorage';
import { RESTAURANT_LIST, MONTHS } from '@/lib/taxFormData';

interface SalesReportingProps {
  onBack: () => void;
}

export default function SalesReporting({ onBack }: SalesReportingProps) {
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  
  const [reportData, setReportData] = useState({
    bulanPelaporan: '',
    tahunPelaporan: new Date().getFullYear().toString(),
    namaRestoran: '',
    petugasInput: ''
  });

  const [dailySales, setDailySales] = useState<Array<{
    tanggal: number;
    buyers: Array<{ pembeli: string; nominal: number; }>;
    totalHarian: number;
  }>>([]);

  const initializeDailySales = () => {
    const days = [];
    for (let i = 1; i <= 31; i++) {
      days.push({
        tanggal: i,
        buyers: Array.from({ length: 5 }, (_, index) => ({ pembeli: `Pembeli ${index + 1}`, nominal: 0 })),
        totalHarian: 0
      });
    }
    setDailySales(days);
  };

  const updateBuyer = (dayIndex: number, buyerIndex: number, field: 'pembeli' | 'nominal', value: string | number) => {
    setDailySales(prev => {
      const updated = [...prev];
      updated[dayIndex].buyers[buyerIndex] = {
        ...updated[dayIndex].buyers[buyerIndex],
        [field]: value
      };
      
      // Recalculate daily total
      updated[dayIndex].totalHarian = updated[dayIndex].buyers.reduce((sum, buyer) => sum + (buyer.nominal || 0), 0);
      
      return updated;
    });
  };

  const addBuyer = (dayIndex: number) => {
    setDailySales(prev => {
      const updated = [...prev];
      const currentBuyerCount = updated[dayIndex].buyers.length;
      if (currentBuyerCount < 200) {
        updated[dayIndex].buyers.push({ pembeli: `Pembeli ${currentBuyerCount + 1}`, nominal: 0 });
      }
      return updated;
    });
  };

  const getTotalBulanan = () => {
    return dailySales.reduce((sum, day) => sum + day.totalHarian, 0);
  };

  const handleSubmit = () => {
    if (captchaVerified) {
      const salesData: SalesReportData = {
        id: DataStorage.generateId(),
        timestamp: new Date().toISOString(),
        ...reportData,
        dailySales,
        totalBulanan: getTotalBulanan()
      };
      
      DataStorage.saveSalesReport(salesData);
      alert('Laporan berhasil disimpan!');
      onBack();
    }
  };

  const exportToExcel = () => {
    const exportData = dailySales.map(day => ({
      Tanggal: day.tanggal,
      'Total Pembeli': day.buyers.length,
      'Total Harian': `Rp ${day.totalHarian.toLocaleString('id-ID')}`,
      'Detail Pembeli': day.buyers.map(b => `${b.pembeli}: Rp ${b.nominal.toLocaleString('id-ID')}`).join('; ')
    }));
    
    DataStorage.exportToExcel(exportData, `Laporan_${reportData.namaRestoran}_${reportData.bulanPelaporan}_${reportData.tahunPelaporan}`);
  };

  if (showCaptcha) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <Button variant="outline" onClick={() => setShowCaptcha(false)} className="mb-4">← Kembali ke Form</Button>
            <CaptchaVerification onVerify={(isValid) => { setCaptchaVerified(isValid); if (isValid) handleSubmit(); }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Button variant="outline" onClick={onBack}>← Kembali</Button>
            <h1 className="text-2xl font-bold">Laporan Penjualan Harian Bulanan</h1>
            <div className="w-20"></div>
          </div>

          <Card className="mb-6">
            <CardHeader><CardTitle>Informasi Laporan</CardTitle></CardHeader>
            <CardContent className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <Label>Bulan Pelaporan *</Label>
                <Select value={reportData.bulanPelaporan} onValueChange={(value) => setReportData(prev => ({ ...prev, bulanPelaporan: value }))}>
                  <SelectTrigger><SelectValue placeholder="Pilih bulan" /></SelectTrigger>
                  <SelectContent>{MONTHS.map(month => <SelectItem key={month} value={month}>{month}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              
              <div>
                <Label>Tahun Pelaporan</Label>
                <Input type="number" value={reportData.tahunPelaporan} onChange={(e) => setReportData(prev => ({ ...prev, tahunPelaporan: e.target.value }))} placeholder="2024" />
              </div>
              
              <div>
                <Label>Nama Restoran *</Label>
                <Select value={reportData.namaRestoran} onValueChange={(value) => setReportData(prev => ({ ...prev, namaRestoran: value }))}>
                  <SelectTrigger><SelectValue placeholder="Pilih restoran" /></SelectTrigger>
                  <SelectContent>{RESTAURANT_LIST.map(restaurant => <SelectItem key={restaurant} value={restaurant}>{restaurant}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              
              <div>
                <Label>Nama Petugas Input *</Label>
                <Input value={reportData.petugasInput} onChange={(e) => setReportData(prev => ({ ...prev, petugasInput: e.target.value }))} placeholder="Nama petugas" />
              </div>
            </CardContent>
          </Card>

          {reportData.bulanPelaporan && reportData.namaRestoran && (
            <>
              {dailySales.length === 0 && (
                <div className="text-center mb-6">
                  <Button onClick={initializeDailySales}>Generate Tabel Penjualan Harian</Button>
                </div>
              )}

              {dailySales.length > 0 && (
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Tabel Penjualan Harian - {reportData.namaRestoran}</CardTitle>
                      <div className="flex space-x-2">
                        <Button onClick={exportToExcel} variant="outline"><Download className="h-4 w-4 mr-2" />Export Excel</Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto max-h-96 overflow-y-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="sticky top-0 bg-white">Tanggal</TableHead>
                            <TableHead className="sticky top-0 bg-white">Pembeli & Nominal</TableHead>
                            <TableHead className="sticky top-0 bg-white">Total Harian</TableHead>
                            <TableHead className="sticky top-0 bg-white">Aksi</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {dailySales.map((day, dayIndex) => (
                            <TableRow key={day.tanggal}>
                              <TableCell className="font-medium">{day.tanggal}</TableCell>
                              <TableCell>
                                <div className="space-y-2 max-h-32 overflow-y-auto">
                                  {day.buyers.map((buyer, buyerIndex) => (
                                    <div key={buyerIndex} className="flex space-x-2 items-center">
                                      <Input
                                        placeholder="Nama pembeli"
                                        value={buyer.pembeli}
                                        onChange={(e) => updateBuyer(dayIndex, buyerIndex, 'pembeli', e.target.value)}
                                        className="text-xs"
                                      />
                                      <div className="flex items-center">
                                        <span className="text-xs mr-1">Rp</span>
                                        <Input
                                          type="number"
                                          placeholder="0"
                                          value={buyer.nominal || ''}
                                          onChange={(e) => updateBuyer(dayIndex, buyerIndex, 'nominal', parseInt(e.target.value) || 0)}
                                          className="text-xs w-24"
                                        />
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </TableCell>
                              <TableCell className="font-semibold">Rp {day.totalHarian.toLocaleString('id-ID')}</TableCell>
                              <TableCell>
                                <Button size="sm" onClick={() => addBuyer(dayIndex)} disabled={day.buyers.length >= 200}>
                                  <Plus className="h-3 w-3" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                    
                    <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Total Bulanan:</span>
                        <span className="text-xl font-bold text-green-600">Rp {getTotalBulanan().toLocaleString('id-ID')}</span>
                      </div>
                    </div>

                    <div className="flex justify-end mt-6">
                      <Button onClick={() => setShowCaptcha(true)} disabled={!reportData.petugasInput}>
                        Submit Laporan →
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
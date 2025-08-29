import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Download, FileText, BarChart3, Users, ChevronDown, ChevronRight } from 'lucide-react';
import DataStorage, { TaxRegistrationData, SalesReportData } from '@/lib/dataStorage';

export default function AdminDashboard() {
  const [taxRegistrations, setTaxRegistrations] = useState<TaxRegistrationData[]>([]);
  const [salesReports, setSalesReports] = useState<SalesReportData[]>([]);
  const [expandedReports, setExpandedReports] = useState<Set<string>>(new Set());

  useEffect(() => {
    setTaxRegistrations(DataStorage.getTaxRegistrations());
    setSalesReports(DataStorage.getSalesReports());
  }, []);

  const toggleReportExpansion = (reportId: string) => {
    setExpandedReports(prev => {
      const newSet = new Set(prev);
      if (newSet.has(reportId)) {
        newSet.delete(reportId);
      } else {
        newSet.add(reportId);
      }
      return newSet;
    });
  };

  const exportTaxData = () => {
    const exportData = taxRegistrations.map(reg => ({
      'Tanggal Pendaftaran': reg.basicInfo.tanggalPendataan,
      'Jenis Pendataan': reg.basicInfo.jenisPendataan,
      'Bidang Usaha': reg.basicInfo.bidangUsaha,
      'Nama Pemilik': reg.pemilik.nama,
      'NIK Pemilik': reg.pemilik.nik,
      'NPWP Pemilik': reg.pemilik.npwp,
      'Email Pemilik': reg.pemilik.email,
      'Nama Penanggung Jawab': reg.penanggungJawab.nama,
      'NIK Penanggung Jawab': reg.penanggungJawab.nik,
      'Email Penanggung Jawab': reg.penanggungJawab.email,
      'Jumlah Objek Pajak': reg.objekPajak?.length || 0,
      'Waktu Submit': new Date(reg.timestamp).toLocaleString('id-ID')
    }));
    
    DataStorage.exportToExcel(exportData, `Data_Pendaftaran_Wajib_Pajak_${new Date().toISOString().split('T')[0]}`);
  };

  const exportSalesData = () => {
    const exportData = salesReports.map(report => ({
      'Bulan Pelaporan': report.bulanPelaporan,
      'Tahun Pelaporan': report.tahunPelaporan,
      'Nama Restoran': report.namaRestoran,
      'Petugas Input': report.petugasInput,
      'Total Bulanan': `Rp ${report.totalBulanan.toLocaleString('id-ID')}`,
      'Jumlah Hari Laporan': report.dailySales.length,
      'Waktu Submit': new Date(report.timestamp).toLocaleString('id-ID')
    }));
    
    DataStorage.exportToExcel(exportData, `Data_Laporan_Penjualan_${new Date().toISOString().split('T')[0]}`);
  };

  const exportDetailedSalesData = (report: SalesReportData) => {
    const detailedData: Record<string, string | number>[] = [];
    
    report.dailySales.forEach(day => {
      day.buyers.forEach((buyer, index) => {
        if (buyer.pembeli && buyer.nominal > 0) {
          detailedData.push({
            'Restoran': report.namaRestoran,
            'Bulan': report.bulanPelaporan,
            'Tahun': report.tahunPelaporan,
            'Tanggal': day.tanggal,
            'Pembeli': buyer.pembeli,
            'Nominal': buyer.nominal,
            'Petugas Input': report.petugasInput,
            'Waktu Submit': new Date(report.timestamp).toLocaleString('id-ID')
          });
        }
      });
    });
    
    DataStorage.exportToExcel(detailedData, `Detail_Penjualan_${report.namaRestoran}_${report.bulanPelaporan}_${report.tahunPelaporan}`);
  };

  const refreshData = () => {
    setTaxRegistrations(DataStorage.getTaxRegistrations());
    setSalesReports(DataStorage.getSalesReports());
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pendaftaran</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{taxRegistrations.length}</div>
            <p className="text-xs text-muted-foreground">Data wajib pajak terdaftar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Laporan</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{salesReports.length}</div>
            <p className="text-xs text-muted-foreground">Laporan penjualan masuk</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pendapatan</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              Rp {salesReports.reduce((sum, report) => sum + report.totalBulanan, 0).toLocaleString('id-ID')}
            </div>
            <p className="text-xs text-muted-foreground">Total dari semua laporan</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manajemen Data</h2>
        <Button onClick={refreshData} variant="outline">
          🔄 Refresh Data
        </Button>
      </div>

      <Tabs defaultValue="tax-registrations" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tax-registrations">Pendaftaran Wajib Pajak</TabsTrigger>
          <TabsTrigger value="sales-reports">Laporan Penjualan</TabsTrigger>
          <TabsTrigger value="daily-sales">Detail Penjualan Harian</TabsTrigger>
        </TabsList>

        <TabsContent value="tax-registrations" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Data Pendaftaran Wajib Pajak</CardTitle>
                <Button onClick={exportTaxData} variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Excel
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>No</TableHead>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>Nama Pemilik</TableHead>
                      <TableHead>NIK</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Bidang Usaha</TableHead>
                      <TableHead>Objek Pajak</TableHead>
                      <TableHead>Waktu Submit</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {taxRegistrations.map((reg, index) => (
                      <TableRow key={reg.id}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{reg.basicInfo.tanggalPendataan}</TableCell>
                        <TableCell>{reg.pemilik.nama}</TableCell>
                        <TableCell>{reg.pemilik.nik}</TableCell>
                        <TableCell>{reg.pemilik.email}</TableCell>
                        <TableCell>{reg.basicInfo.bidangUsaha}</TableCell>
                        <TableCell>{reg.objekPajak?.length || 0}</TableCell>
                        <TableCell>{new Date(reg.timestamp).toLocaleString('id-ID')}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {taxRegistrations.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    Belum ada data pendaftaran wajib pajak
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sales-reports" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Data Laporan Penjualan</CardTitle>
                <Button onClick={exportSalesData} variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Excel
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>No</TableHead>
                      <TableHead>Restoran</TableHead>
                      <TableHead>Bulan</TableHead>
                      <TableHead>Tahun</TableHead>
                      <TableHead>Petugas</TableHead>
                      <TableHead>Total Bulanan</TableHead>
                      <TableHead>Waktu Submit</TableHead>
                      <TableHead>Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {salesReports.map((report, index) => (
                      <TableRow key={report.id}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{report.namaRestoran}</TableCell>
                        <TableCell>{report.bulanPelaporan}</TableCell>
                        <TableCell>{report.tahunPelaporan}</TableCell>
                        <TableCell>{report.petugasInput}</TableCell>
                        <TableCell className="font-semibold text-green-600">
                          Rp {report.totalBulanan.toLocaleString('id-ID')}
                        </TableCell>
                        <TableCell>{new Date(report.timestamp).toLocaleString('id-ID')}</TableCell>
                        <TableCell>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => exportDetailedSalesData(report)}
                          >
                            <Download className="h-3 w-3 mr-1" />
                            Detail
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {salesReports.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    Belum ada data laporan penjualan
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="daily-sales" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Detail Penjualan Harian Semua Restoran</CardTitle>
              <p className="text-sm text-gray-600">Klik pada laporan untuk melihat detail penjualan per tanggal</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {salesReports.map((report) => (
                  <Collapsible key={report.id}>
                    <CollapsibleTrigger 
                      className="flex items-center justify-between w-full p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      onClick={() => toggleReportExpansion(report.id)}
                    >
                      <div className="flex items-center space-x-4">
                        {expandedReports.has(report.id) ? 
                          <ChevronDown className="h-4 w-4" /> : 
                          <ChevronRight className="h-4 w-4" />
                        }
                        <div className="text-left">
                          <div className="font-semibold">{report.namaRestoran}</div>
                          <div className="text-sm text-gray-600">
                            {report.bulanPelaporan} {report.tahunPelaporan} - {report.petugasInput}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-green-600">
                          Rp {report.totalBulanan.toLocaleString('id-ID')}
                        </div>
                        <div className="text-sm text-gray-600">
                          {report.dailySales.filter(day => day.totalHarian > 0).length} hari aktif
                        </div>
                      </div>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent className="mt-4">
                      <div className="overflow-x-auto max-h-96 overflow-y-auto border rounded-lg">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="sticky top-0 bg-white">Tanggal</TableHead>
                              <TableHead className="sticky top-0 bg-white">Pembeli</TableHead>
                              <TableHead className="sticky top-0 bg-white">Nominal</TableHead>
                              <TableHead className="sticky top-0 bg-white">Total Harian</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {report.dailySales.map((day) => {
                              const activeBuyers = day.buyers.filter(buyer => buyer.pembeli && buyer.nominal > 0);
                              if (activeBuyers.length === 0) return null;
                              
                              return activeBuyers.map((buyer, buyerIndex) => (
                                <TableRow key={`${day.tanggal}-${buyerIndex}`}>
                                  {buyerIndex === 0 && (
                                    <TableCell rowSpan={activeBuyers.length} className="font-medium">
                                      {day.tanggal}
                                    </TableCell>
                                  )}
                                  <TableCell>{buyer.pembeli}</TableCell>
                                  <TableCell>Rp {buyer.nominal.toLocaleString('id-ID')}</TableCell>
                                  {buyerIndex === 0 && (
                                    <TableCell rowSpan={activeBuyers.length} className="font-semibold">
                                      Rp {day.totalHarian.toLocaleString('id-ID')}
                                    </TableCell>
                                  )}
                                </TableRow>
                              ));
                            })}
                          </TableBody>
                        </Table>
                      </div>
                      <div className="mt-4 flex justify-end">
                        <Button 
                          size="sm" 
                          onClick={() => exportDetailedSalesData(report)}
                          variant="outline"
                        >
                          <Download className="h-3 w-3 mr-1" />
                          Export Detail Laporan Ini
                        </Button>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                ))}
                
                {salesReports.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    Belum ada data laporan penjualan
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Trash2 } from 'lucide-react';
import CaptchaVerification from '@/components/CaptchaVerification';
import DataStorage, { TaxRegistrationData } from '@/lib/dataStorage';
import { 
  JENIS_PENDATAAN_OPTIONS, 
  BIDANG_USAHA_OPTIONS, 
  NAMA_OBJEK_OPTIONS,
  validateNIK,
  validateNPWP,
  validatePhone,
  validatePostalCode,
  validateRTRW,
  formatToUpperCase,
  formatPhoneNumber,
  formatEmail
} from '@/lib/taxFormData';

interface TaxRegistrationProps {
  onBack: () => void;
}

export default function TaxRegistration({ onBack }: TaxRegistrationProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  
  const [formData, setFormData] = useState<Partial<TaxRegistrationData>>({
    basicInfo: { tanggalPendataan: '', jenisPendataan: '', bidangUsaha: '' },
    pemilik: { nama: '', nik: '', npwp: '', alamat: '', rtRw: '', kelurahan: '', kecamatan: '', kabupaten: '', noTelp: '', email: '', kodePos: '' },
    penanggungJawab: { nama: '', nik: '', npwp: '', alamat: '', rtRw: '', kelurahan: '', kecamatan: '', kabupaten: '', noTelp: '', email: '', kodePos: '' },
    objekPajak: [],
    penginputanObjek: { jenisObjek: '', tglDaftar: '', nama: '', jalan: '', rtRw: '', kecamatan: '', kelurahan: '', kabupaten: '', noTelp: '', kodePos: '', mediaSosial: {} }
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateFormData = (section: string, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section as keyof typeof prev], [field]: value }
    }));
    if (errors[`${section}.${field}`]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[`${section}.${field}`];
        return newErrors;
      });
    }
  };

  const validatePage1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.basicInfo?.tanggalPendataan) newErrors['basicInfo.tanggalPendataan'] = 'Tanggal pendataan wajib diisi';
    if (!formData.basicInfo?.jenisPendataan) newErrors['basicInfo.jenisPendataan'] = 'Jenis pendataan wajib dipilih';
    if (!formData.basicInfo?.bidangUsaha) newErrors['basicInfo.bidangUsaha'] = 'Bidang usaha wajib dipilih';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePage2 = () => {
    const newErrors: Record<string, string> = {};
    const pemilik = formData.pemilik!;
    const pj = formData.penanggungJawab!;
    
    // Validate Pemilik
    if (!pemilik.nama) newErrors['pemilik.nama'] = 'Nama pemilik wajib diisi';
    if (!pemilik.nik) newErrors['pemilik.nik'] = 'NIK pemilik wajib diisi';
    else if (!validateNIK(pemilik.nik)) newErrors['pemilik.nik'] = 'NIK harus 16 digit angka';
    if (!pemilik.npwp) newErrors['pemilik.npwp'] = 'NPWP pemilik wajib diisi';
    else if (!validateNPWP(pemilik.npwp)) newErrors['pemilik.npwp'] = 'NPWP harus 15 digit angka';
    
    // Validate Penanggung Jawab
    if (!pj.nama) newErrors['penanggungJawab.nama'] = 'Nama penanggung jawab wajib diisi';
    if (!pj.nik) newErrors['penanggungJawab.nik'] = 'NIK penanggung jawab wajib diisi';
    else if (!validateNIK(pj.nik)) newErrors['penanggungJawab.nik'] = 'NIK harus 16 digit angka';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (currentPage === 1 && validatePage1()) setCurrentPage(2);
    else if (currentPage === 2 && validatePage2()) setCurrentPage(3);
    else if (currentPage === 3) setShowCaptcha(true);
  };

  const handleSubmit = () => {
    if (captchaVerified) {
      const registrationData: TaxRegistrationData = {
        id: DataStorage.generateId(),
        timestamp: new Date().toISOString(),
        ...formData as TaxRegistrationData
      };
      DataStorage.saveTaxRegistration(registrationData);
      alert('Data berhasil disimpan!');
      onBack();
    }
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
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Button variant="outline" onClick={onBack}>← Kembali</Button>
            <h1 className="text-2xl font-bold">Form Pendaftaran Wajib Pajak</h1>
            <div className="w-20"></div>
          </div>

          <div className="mb-6">
            <Progress value={(currentPage / 3) * 100} className="h-2" />
            <div className="flex justify-between mt-2 text-sm text-gray-600">
              <span className={currentPage >= 1 ? 'font-semibold' : ''}>Halaman 1</span>
              <span className={currentPage >= 2 ? 'font-semibold' : ''}>Halaman 2</span>
              <span className={currentPage >= 3 ? 'font-semibold' : ''}>Halaman 3</span>
            </div>
          </div>

          {currentPage === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Form Pendaftaran Wajib Pajak (Halaman 1)</CardTitle>
                <p className="text-sm text-red-600">* Semua field wajib diisi</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Tanggal Pendataan *</Label>
                  <Input type="date" value={formData.basicInfo?.tanggalPendataan || ''} onChange={(e) => updateFormData('basicInfo', 'tanggalPendataan', e.target.value)} />
                  {errors['basicInfo.tanggalPendataan'] && <p className="text-sm text-red-500 mt-1">{errors['basicInfo.tanggalPendataan']}</p>}
                </div>
                <div>
                  <Label>Jenis Pendataan *</Label>
                  <Select value={formData.basicInfo?.jenisPendataan || ''} onValueChange={(value) => updateFormData('basicInfo', 'jenisPendataan', value)}>
                    <SelectTrigger><SelectValue placeholder="Pilih jenis pendataan" /></SelectTrigger>
                    <SelectContent>{JENIS_PENDATAAN_OPTIONS.map(option => <SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Bidang Usaha *</Label>
                  <Select value={formData.basicInfo?.bidangUsaha || ''} onValueChange={(value) => updateFormData('basicInfo', 'bidangUsaha', value)}>
                    <SelectTrigger><SelectValue placeholder="Pilih bidang usaha" /></SelectTrigger>
                    <SelectContent>{BIDANG_USAHA_OPTIONS.map(option => <SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end pt-4">
                  <Button onClick={handleNext}>Lanjut ke Halaman 2 →</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {currentPage === 2 && (
            <div className="space-y-6">
              <Card>
                <CardHeader><CardTitle>Form Pemilik</CardTitle></CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Nama *</Label>
                    <Input value={formData.pemilik?.nama || ''} onChange={(e) => updateFormData('pemilik', 'nama', formatToUpperCase(e.target.value))} placeholder="NAMA LENGKAP" />
                  </div>
                  <div>
                    <Label>NIK * (16 digit)</Label>
                    <Input value={formData.pemilik?.nik || ''} onChange={(e) => updateFormData('pemilik', 'nik', e.target.value.replace(/\D/g, '').slice(0, 16))} placeholder="1234567890123456" />
                  </div>
                  <div>
                    <Label>NPWP * (15 digit)</Label>
                    <Input value={formData.pemilik?.npwp || ''} onChange={(e) => updateFormData('pemilik', 'npwp', e.target.value.replace(/\D/g, '').slice(0, 15))} placeholder="123456789012345" />
                  </div>
                  <div>
                    <Label>Email *</Label>
                    <Input value={formData.pemilik?.email || ''} onChange={(e) => updateFormData('pemilik', 'email', formatEmail(e.target.value))} placeholder="nama@gmail.com" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Form Penanggung Jawab</CardTitle></CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Nama *</Label>
                    <Input value={formData.penanggungJawab?.nama || ''} onChange={(e) => updateFormData('penanggungJawab', 'nama', formatToUpperCase(e.target.value))} placeholder="NAMA LENGKAP" />
                  </div>
                  <div>
                    <Label>NIK * (16 digit)</Label>
                    <Input value={formData.penanggungJawab?.nik || ''} onChange={(e) => updateFormData('penanggungJawab', 'nik', e.target.value.replace(/\D/g, '').slice(0, 16))} placeholder="1234567890123456" />
                  </div>
                  <div>
                    <Label>NPWP * (15 digit)</Label>
                    <Input value={formData.penanggungJawab?.npwp || ''} onChange={(e) => updateFormData('penanggungJawab', 'npwp', e.target.value.replace(/\D/g, '').slice(0, 15))} placeholder="123456789012345" />
                  </div>
                  <div>
                    <Label>Email *</Label>
                    <Input value={formData.penanggungJawab?.email || ''} onChange={(e) => updateFormData('penanggungJawab', 'email', formatEmail(e.target.value))} placeholder="nama@gmail.com" />
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setCurrentPage(1)}>← Kembali</Button>
                <Button onClick={handleNext}>Lanjut ke Halaman 3 →</Button>
              </div>
            </div>
          )}

          {currentPage === 3 && (
            <div className="space-y-6">
              <Card>
                <CardHeader><CardTitle>Data Wajib Pajak</CardTitle></CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div><strong>Tanggal Pendaftaran:</strong> {formData.basicInfo?.tanggalPendataan}</div>
                    <div><strong>NIK:</strong> {formData.pemilik?.nik}</div>
                    <div><strong>Nama Pemilik:</strong> {formData.pemilik?.nama}</div>
                    <div><strong>Email:</strong> {formData.pemilik?.email}</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Data Objek Pajak</CardTitle></CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>No</TableHead>
                        <TableHead>Nama Objek</TableHead>
                        <TableHead>Jenis Pajak</TableHead>
                        <TableHead>Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {formData.objekPajak?.map((obj, index) => (
                        <TableRow key={obj.id}>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>
                            <Select value={obj.namaObjek} onValueChange={(value) => updateObjekPajak(obj.id, 'namaObjek', value)}>
                              <SelectTrigger><SelectValue /></SelectTrigger>
                              <SelectContent>{NAMA_OBJEK_OPTIONS.map(option => <SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell><Input value={obj.jenisPajak} onChange={(e) => updateObjekPajak(obj.id, 'jenisPajak', e.target.value)} /></TableCell>
                          <TableCell><Button variant="destructive" size="sm" onClick={() => removeObjekPajak(obj.id)}><Trash2 className="h-4 w-4" /></Button></TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <Button onClick={addObjekPajak} className="mt-4"><Plus className="h-4 w-4 mr-2" />Tambah Objek</Button>
                </CardContent>
              </Card>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setCurrentPage(2)}>← Kembali</Button>
                <Button onClick={handleNext}>Submit Data →</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  function addObjekPajak() {
    const newObjek = { id: DataStorage.generateId(), namaObjek: '', jenisPajak: '', jalan: '', kecamatanOp: '', kelurahanOp: '', tglDaftarOp: '' };
    setFormData(prev => ({ ...prev, objekPajak: [...(prev.objekPajak || []), newObjek] }));
  }

  function removeObjekPajak(id: string) {
    setFormData(prev => ({ ...prev, objekPajak: prev.objekPajak?.filter(obj => obj.id !== id) || [] }));
  }

  function updateObjekPajak(id: string, field: string, value: string) {
    setFormData(prev => ({ ...prev, objekPajak: prev.objekPajak?.map(obj => obj.id === id ? { ...obj, [field]: value } : obj) || [] }));
  }
}
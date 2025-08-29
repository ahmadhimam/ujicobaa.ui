import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Users, Shield, FileText, BarChart3 } from 'lucide-react';
import TaxRegistration from './TaxRegistration';
import SalesReporting from './SalesReporting';
import AdminDashboard from './AdminDashboard';

export default function Index() {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [currentView, setCurrentView] = useState<'home' | 'user' | 'admin' | 'tax' | 'sales'>('home');

  const handleAdminLogin = () => {
    if (adminPassword === 'admin123') {
      setCurrentView('admin');
      setShowAdminLogin(false);
      setAdminPassword('');
    } else {
      alert('Password salah!');
    }
  };

  // Tax Registration View
  if (currentView === 'tax') {
    return <TaxRegistration onBack={() => setCurrentView('user')} />;
  }

  // Sales Reporting View
  if (currentView === 'sales') {
    return <SalesReporting onBack={() => setCurrentView('user')} />;
  }

  // User Portal View
  if (currentView === 'user') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Portal Pengguna</h1>
            <Button variant="outline" onClick={() => setCurrentView('home')}>
              ← Kembali ke Beranda
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setCurrentView('tax')}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-6 w-6" />
                  <span>Form Pendaftaran Wajib Pajak</span>
                </CardTitle>
                <CardDescription>
                  Formulir pendaftaran wajib pajak dengan data pemilik dan penanggung jawab
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Mulai Pendaftaran</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setCurrentView('sales')}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-6 w-6" />
                  <span>Pencatatan dan Pelaporan</span>
                </CardTitle>
                <CardDescription>
                  Laporan penjualan harian bulanan untuk restoran dan warung makan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Buat Laporan</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Admin Portal View
  if (currentView === 'admin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Portal Admin</h1>
            <Button variant="outline" onClick={() => setCurrentView('home')}>
              ← Logout
            </Button>
          </div>
          <AdminDashboard />
        </div>
      </div>
    );
  }

  // Home View
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Sistem Pendataan Wajib Pajak
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Platform digital untuk pendaftaran wajib pajak dan pelaporan penjualan harian bulanan
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* User Portal Card */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setCurrentView('user')}>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full w-fit">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl">Portal Pengguna</CardTitle>
              <CardDescription>
                Akses untuk pendaftaran wajib pajak dan pelaporan penjualan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-gray-500" />
                  <span className="text-sm">Form Pendaftaran Wajib Pajak</span>
                </div>
                <div className="flex items-center space-x-3">
                  <BarChart3 className="h-5 w-5 text-gray-500" />
                  <span className="text-sm">Laporan Penjualan Harian Bulanan</span>
                </div>
              </div>
              <Button className="w-full mt-6">
                Masuk Portal Pengguna
              </Button>
            </CardContent>
          </Card>

          {/* Admin Portal Card */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 p-3 bg-red-100 rounded-full w-fit">
                <Shield className="h-8 w-8 text-red-600" />
              </div>
              <CardTitle className="text-2xl">Portal Admin</CardTitle>
              <CardDescription>
                Dashboard admin untuk mengelola data dan laporan
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!showAdminLogin ? (
                <Button 
                  className="w-full" 
                  variant="destructive"
                  onClick={() => setShowAdminLogin(true)}
                >
                  Login Admin
                </Button>
              ) : (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="admin-password">Password Admin</Label>
                    <Input
                      id="admin-password"
                      type="password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="Masukkan password admin"
                      onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
                    />
                  </div>
                  <div className="flex space-x-2">
                    <Button onClick={handleAdminLogin} className="flex-1">
                      Login
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setShowAdminLogin(false);
                        setAdminPassword('');
                      }}
                    >
                      Batal
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 text-center">
                    Demo: gunakan password "admin123"
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-gray-500">
            © 2024 Sistem Pendataan Wajib Pajak. Dilindungi keamanan data.
          </p>
        </div>
      </div>
    </div>
  );
}
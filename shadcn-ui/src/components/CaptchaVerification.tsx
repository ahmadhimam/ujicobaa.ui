import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

interface CaptchaVerificationProps {
  onVerify: (isValid: boolean) => void;
  onReset?: () => void;
}

const CaptchaVerification = ({ onVerify, onReset }: CaptchaVerificationProps) => {
  const [captchaCode, setCaptchaCode] = useState('');
  const [userInput, setUserInput] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState('');

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(result);
    setUserInput('');
    setError('');
    setIsVerified(false);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleVerify = () => {
    if (userInput.toUpperCase() === captchaCode) {
      setIsVerified(true);
      setError('');
      onVerify(true);
    } else {
      setError('Kode CAPTCHA salah. Silakan coba lagi.');
      generateCaptcha();
      onVerify(false);
    }
  };

  const handleReset = () => {
    generateCaptcha();
    setIsVerified(false);
    if (onReset) onReset();
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent className="p-6">
        <div className="space-y-4">
          <Label className="text-sm font-medium">Verifikasi CAPTCHA</Label>
          
          <div className="flex items-center space-x-4">
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 px-4 py-2 font-mono text-lg font-bold tracking-wider select-none">
              {captchaCode}
            </div>
            <Button 
              type="button" 
              variant="outline" 
              size="sm"
              onClick={generateCaptcha}
            >
              ↻ Refresh
            </Button>
          </div>

          <div className="space-y-2">
            <Input
              type="text"
              placeholder="Masukkan kode CAPTCHA"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value.toUpperCase())}
              className={error ? 'border-red-500' : ''}
              disabled={isVerified}
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            {isVerified && <p className="text-sm text-green-500">✓ CAPTCHA berhasil diverifikasi</p>}
          </div>

          <div className="flex space-x-2">
            <Button 
              type="button" 
              onClick={handleVerify}
              disabled={!userInput || isVerified}
              className="flex-1"
            >
              Verifikasi
            </Button>
            {isVerified && (
              <Button 
                type="button" 
                variant="outline" 
                onClick={handleReset}
              >
                Reset
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CaptchaVerification;
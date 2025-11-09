// frontend/src/pages/Signup.tsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { signup } from '@/services/authApi';
import { Loader, UserPlus } from 'lucide-react';

const Signup = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    role: 'farmer' as 'farmer' | 'lab_expert' | 'admin',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const result = await signup({
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      console.log('Signup successful:', result.user);
      navigate('/dashboard');
      
    } catch (err) {
      console.error('Signup error:', err);
      setError(err instanceof Error ? err.message : 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-green-100 to-emerald-50 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-2">🌱 GreenThumb</h1>
          <p className="text-green-600">Plant & Soil Health Analyzer</p>
        </div>

        <Card className="shadow-2xl border-2 border-green-200">
          <CardHeader className="space-y-1 bg-gradient-to-br from-green-50 to-transparent">
            <CardTitle className="text-2xl font-bold text-center flex items-center justify-center gap-2">
              <UserPlus className="h-6 w-6" />
              {t('auth.signup')}
            </CardTitle>
            <p className="text-sm text-muted-foreground text-center">
              {t('auth.getStarted')}
            </p>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">{t('auth.email')}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="farmer@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  disabled={loading}
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">{t('auth.password')}</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  disabled={loading}
                  minLength={6}
                  className="h-11"
                />
                <p className="text-xs text-muted-foreground">Minimum 6 characters</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">{t('auth.confirmPassword')}</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                  disabled={loading}
                  minLength={6}
                  className="h-11"
                />
              </div>

              <div className="space-y-3">
                <Label>{t('auth.selectRole')}</Label>
                <div className="grid grid-cols-1 gap-2">
                  <label
                    className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.role === 'farmer'
                        ? 'border-green-600 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="farmer"
                      checked={formData.role === 'farmer'}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                      className="mr-3"
                      disabled={loading}
                    />
                    <div>
                      <div className="font-medium">🌾 {t('auth.farmer')}</div>
                      <div className="text-xs text-muted-foreground">For farm owners and agricultural workers</div>
                    </div>
                  </label>

                  <label
                    className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.role === 'lab_expert'
                        ? 'border-green-600 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="lab_expert"
                      checked={formData.role === 'lab_expert'}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                      className="mr-3"
                      disabled={loading}
                    />
                    <div>
                      <div className="font-medium">🔬 {t('auth.labExpert')}</div>
                      <div className="text-xs text-muted-foreground">For agricultural researchers and lab technicians</div>
                    </div>
                  </label>

                  <label
                    className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.role === 'admin'
                        ? 'border-green-600 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value="admin"
                      checked={formData.role === 'admin'}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                      className="mr-3"
                      disabled={loading}
                    />
                    <div>
                      <div className="font-medium">👤 {t('auth.admin')}</div>
                      <div className="text-xs text-muted-foreground">For system administrators</div>
                    </div>
                  </label>
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg"
                >
                  ⚠️ {error}
                </motion.div>
              )}

              <Button
                type="submit"
                className="w-full h-11 bg-green-600 hover:bg-green-700"
                size="lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader className="mr-2 h-5 w-5 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    <UserPlus className="mr-2 h-5 w-5" />
                    {t('auth.signup')}
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">{t('auth.alreadyHaveAccount')} </span>
              <Link to="/login" className="text-green-600 hover:text-green-700 hover:underline font-semibold">
                {t('auth.login')}
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Signup;
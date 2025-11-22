'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Coins, Flame, Crown, Sparkles, TrendingUp, Shield, Star, Zap, Gift, Diamond } from 'lucide-react';

export default function Home() {
  const [activeBonus, setActiveBonus] = useState<string | null>(null);

  const handleCTAClick = (action: string) => {
    setActiveBonus(action);
    setTimeout(() => setActiveBonus(null), 3000);
    // Redirect to zoe991.com
    window.open('http://zoe991.com', '_blank');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section with Dragon Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Dragon Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://i.ibb.co/V0zSS3SK/mythical-dragon-beast-anime-style.jpg"
            alt="Mythical Dragon Background"
            fill
            className="object-cover"
            style={{ objectPosition: 'center 20%' }}
            priority
            quality={85}
          />
          {/* Fallback gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-orange-900 to-yellow-900 opacity-90" />
          {/* Dark Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>

        {/* Floating Casino Elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-20 text-6xl animate-bounce">🎰</div>
          <div className="absolute bottom-20 left-20 text-5xl animate-pulse">💰</div>
          <div className="absolute top-1/3 left-10 text-4xl animate-bounce">🎲</div>
          <div className="absolute bottom-1/3 right-10 text-5xl animate-pulse">👑</div>
          <div className="absolute top-2/3 left-1/4 text-4xl animate-bounce">💎</div>
        </div>

        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="text-center space-y-6 md:space-y-8">
            {/* Main Title */}
            <div className="space-y-2 md:space-y-4">
              <Badge className="mb-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-black hover:from-yellow-400 hover:to-orange-400 text-sm md:text-base px-3 py-1 md:px-4 md:py-2 border-2 border-yellow-300 shadow-lg">
                <Flame className="w-4 h-4 md:w-5 md:h-5 mr-1" />
                PERTUALANGAN HUJAN PETIR
              </Badge>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-yellow-400 via-red-500 to-orange-500 bg-clip-text text-transparent leading-tight drop-shadow-2xl">
                ALEXIS17
              </h1>
              
              <p className="text-lg md:text-xl lg:text-2xl text-white max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
                DI SINI GAMPANG DAPATKAN SCATTER DAN PERKALIAN
              </p>
            </div>

            {/* CTA Buttons Container */}
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center mt-8 md:mt-12">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-bold text-base md:text-lg px-6 md:px-8 py-3 md:py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 w-full sm:w-auto"
                onClick={() => handleCTAClick('welcome')}
              >
                <Gift className="w-5 h-5 md:w-6 md:h-6 mr-2" />
                Claim Saldo Gratis100K
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black font-bold text-base md:text-lg px-6 md:px-8 py-3 md:py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 w-full sm:w-auto"
                onClick={() => handleCTAClick('dragon')}
              >
                <Sparkles className="w-5 h-5 md:w-6 md:h-6 mr-2" />
                BONUS SCATTER/PERKALIAN
              </Button>
              
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-bold text-base md:text-lg px-6 md:px-8 py-3 md:py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 w-full sm:w-auto"
                onClick={() => handleCTAClick('vip')}
              >
                <Crown className="w-5 h-5 md:w-6 md:h-6 mr-2" />
                Join VIP Club
              </Button>
            </div>

            {/* Active Bonus Notification */}
            {activeBonus && (
              <div className="mt-6 p-4 bg-yellow-500 text-black rounded-lg font-bold animate-bounce">
                {activeBonus === 'welcome' && '🎉 Saldo Gratis100K Ditambahkan ke Akun Anda!'}
                {activeBonus === 'dragon' && '🐉 BONUS SCATTER/PERKALIAN Diaktifkan!'}
                {activeBonus === 'vip' && '👑 Selamat Datang di VIP Club!'}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 text-yellow-400">
            Mengapa Memilih ALEXIS17?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <Card className="bg-red-800/50 border-yellow-500 backdrop-blur-sm hover:bg-red-800/70 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="text-4xl md:text-5xl mb-4">🐉</div>
                <h3 className="text-xl md:text-2xl font-bold text-yellow-400 mb-2">Permainan</h3>
                <p className="text-yellow-100">Permainan bertema dragon eksklusif dengan kemenangan masif</p>
              </CardContent>
            </Card>

            <Card className="bg-red-800/50 border-yellow-500 backdrop-blur-sm hover:bg-red-800/70 transition-colors">
              <CardContent className="p-6 text-center">
                <Diamond className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-xl md:text-2xl font-bold text-yellow-400 mb-2">Reward Premium</h3>
                <p className="text-yellow-100">Reward mewah dan bonus eksklusif untuk pemain setia</p>
              </CardContent>
            </Card>

            <Card className="bg-red-800/50 border-yellow-500 backdrop-blur-sm hover:bg-red-800/70 transition-colors">
              <CardContent className="p-6 text-center">
                <Shield className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-xl md:text-2xl font-bold text-yellow-400 mb-2">Gaming Aman</h3>
                <p className="text-yellow-100">Keamanan level bank dan fair play terjamin</p>
              </CardContent>
            </Card>

            <Card className="bg-red-800/50 border-yellow-500 backdrop-blur-sm hover:bg-red-800/70 transition-colors">
              <CardContent className="p-6 text-center">
                <Zap className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-xl md:text-2xl font-bold text-yellow-400 mb-2">Menang Instan</h3>
                <p className="text-yellow-100">Gameplay super cepat dan penarikan instan</p>
              </CardContent>
            </Card>

            <Card className="bg-red-800/50 border-yellow-500 backdrop-blur-sm hover:bg-red-800/70 transition-colors">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-xl md:text-2xl font-bold text-yellow-400 mb-2">Kemenangan Progresif</h3>
                <p className="text-yellow-100">Kemenangan progresif yang mengubah hidup menanti Anda</p>
              </CardContent>
            </Card>

            <Card className="bg-red-800/50 border-yellow-500 backdrop-blur-sm hover:bg-red-800/70 transition-colors">
              <CardContent className="p-6 text-center">
                <Star className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-xl md:text-2xl font-bold text-yellow-400 mb-2">Treatment VIP</h3>
                <p className="text-yellow-100">Keuntungan VIP dan layanan personal</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 bg-black/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-yellow-400">500K+</div>
              <div className="text-sm md:text-base text-yellow-100">Pemain Aktif</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-yellow-400">100+</div>
              <div className="text-sm md:text-base text-yellow-100">Permainan</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-yellow-400">24/7</div>
              <div className="text-sm md:text-base text-yellow-100">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-12 md:py-16 px-4">
        <div className="container mx-auto text-center space-y-6 md:space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-400">
            Siap Memulai Petualangan Hujan Petir?
          </h2>
          <p className="text-lg md:text-xl text-yellow-100 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan pemain yang menang besar di provider game online paling legendaris!
          </p>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-bold text-lg md:text-xl px-8 md:px-12 py-4 md:py-6 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            onClick={() => handleCTAClick('welcome')}
          >
            <Coins className="w-6 h-6 md:w-8 md:h-8 mr-3" />
            Mulai Menang Sekarang!
          </Button>
        </div>
      </section>
    </div>
  );
}
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Chrome, Microscope as Microsoft } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Scientific Theme */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 border-2 border-white rounded-full"></div>
          <div className="absolute top-40 right-32 w-24 h-24 border border-white rounded-full"></div>
          <div className="absolute bottom-40 left-32 w-16 h-16 border border-white rounded-full"></div>
          <div className="absolute top-60 left-1/2 w-20 h-20 border border-white rounded-full"></div>
          
          {/* DNA Strand Representation */}
          <div className="absolute top-32 right-20 w-2 h-64 bg-gradient-to-b from-white to-transparent opacity-30 transform rotate-12"></div>
          <div className="absolute top-32 right-24 w-2 h-64 bg-gradient-to-b from-white to-transparent opacity-30 transform -rotate-12"></div>
          
          {/* Chart Lines */}
          <div className="absolute bottom-32 left-16 w-48 h-32 border-l-2 border-b-2 border-white opacity-30">
            <div className="absolute bottom-0 left-4 w-2 h-8 bg-white opacity-40"></div>
            <div className="absolute bottom-0 left-8 w-2 h-16 bg-white opacity-40"></div>
            <div className="absolute bottom-0 left-12 w-2 h-12 bg-white opacity-40"></div>
            <div className="absolute bottom-0 left-16 w-2 h-20 bg-white opacity-40"></div>
            <div className="absolute bottom-0 left-20 w-2 h-24 bg-white opacity-40"></div>
          </div>
        </div>

        {/* Medical Icons */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-8 h-16 bg-white rounded-full"></div>
          <div className="absolute top-1/4 left-1/4 mt-2 ml-2 w-4 h-12 bg-gray-800 rounded-full"></div>
          
          {/* Bacteria/Virus shapes */}
          <div className="absolute top-1/3 right-1/3 w-12 h-12 bg-white rounded-full relative">
            <div className="absolute -top-2 left-1/2 w-4 h-4 bg-white rounded-full transform -translate-x-1/2"></div>
            <div className="absolute -bottom-2 left-1/2 w-4 h-4 bg-white rounded-full transform -translate-x-1/2"></div>
            <div className="absolute top-1/2 -left-2 w-4 h-4 bg-white rounded-full transform -translate-y-1/2"></div>
            <div className="absolute top-1/2 -right-2 w-4 h-4 bg-white rounded-full transform -translate-y-1/2"></div>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          <div>
            <h1 className="text-2xl font-bold mb-2">Login Page</h1>
          </div>
          
          <div className="max-w-md">
            <blockquote className="text-lg font-light leading-relaxed italic">
              "Connecting diverse data and workflows into real-time, actionable intelligence—driving impact from the front lines to the C-suite."
            </blockquote>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 lg:w-1/2 flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="w-full max-w-md">
          <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-6">
              {/* VA Logo */}
              <div className="mx-auto mb-6 w-16 h-16 bg-black rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">VA</span>
              </div>
              <CardTitle className="text-2xl font-semibold text-gray-800">
                Login with
              </CardTitle>
              <CardDescription className="text-gray-600 mt-2">
                Choose your preferred authentication method
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Google Login Button */}
              <Button
                variant="outline"
                size="lg"
                className="w-full h-12 bg-black text-white border-black hover:bg-gray-800 transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg"
              >
                <Chrome className="mr-3 h-5 w-5" />
                Continue with Google
              </Button>

              {/* Microsoft Login Button */}
              <Button
                variant="outline"
                size="lg"
                className="w-full h-12 bg-black text-white border-black hover:bg-gray-800 transition-all duration-200 transform hover:scale-[1.02] hover:shadow-lg"
              >
                <Microsoft className="mr-3 h-5 w-5" />
                Continue with Microsoft
              </Button>

              {/* Additional Info */}
              <div className="pt-6 text-center">
                <p className="text-sm text-gray-600">
                  By continuing, you agree to our{' '}
                  <a href="#" className="text-blue-600 hover:text-blue-800 underline">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-blue-600 hover:text-blue-800 underline">
                    Privacy Policy
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Mobile Header for smaller screens */}
          <div className="lg:hidden text-center mt-8">
            <h1 className="text-xl font-semibold text-gray-800 mb-2">
              Healthcare Intelligence Platform
            </h1>
            <p className="text-sm text-gray-600 max-w-xs mx-auto">
              Connecting data and workflows into actionable intelligence
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
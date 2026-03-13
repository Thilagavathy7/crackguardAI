'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('token');
    const isAuthPage = pathname.startsWith('/auth');
    const isLandingPage = pathname === '/'; // Allow landing page without auth
    const isPublicPage = isAuthPage || isLandingPage;
    
    if (!token && !isPublicPage) {
      // Not logged in and not on a public page, redirect to landing page (not login)
      router.push('/');
    } else if (token && isAuthPage) {
      // Already logged in, redirect to home
      router.push('/main/home');
    }
    
    setIsLoading(false);
  }, [pathname, router]);

  // Show loading while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
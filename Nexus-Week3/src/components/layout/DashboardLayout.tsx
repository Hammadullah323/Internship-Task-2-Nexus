import React, { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { Joyride, Step } from 'react-joyride';

export const DashboardLayout: React.FC = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [runTour, setRunTour] = useState(true);
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const steps: Step[] = [
    {
      target: 'body',
      content: 'Welcome to the Business Nexus Platform! Let us show you around the new features.',
      placement: 'center',
    },
    {
      target: '.tour-wallet', // This class needs to be added to the Wallet Page or link
      content: 'Here is your Digital Wallet. You can manage funds and simulate Stripe transfers here.',
    },
    {
      target: '.tour-documents', // This class needs to be added to Documents
      content: 'The Document Chamber allows you to preview PDFs and sign agreements electronically.',
    },
  ];
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Joyride 
        steps={steps} 
        run={runTour} 
        continuous={true} 
        showProgress={true} 
        showSkipButton={true}
        styles={{
          options: {
            primaryColor: '#8b5cf6',
          }
        }}
      />
      <Navbar />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
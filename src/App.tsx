import { Provider } from 'react-redux';
import { useState, useEffect } from 'react';
import { i18n } from '@lingui/core';
import { I18nProvider } from '@lingui/react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import DashboardLayout from '~components/DashboardLayout';
import { Toaster as Sonner } from '~components/ui/sonner';
import { Toaster } from '~components/ui/toaster';
import { TooltipProvider } from '~components/ui/tooltip';
import { dynamicActivate } from '~locales/index';
import ChangePassword from '~pages/ChangePassword';
import ClientForm from '~pages/ClientForm';
import ClientSessions from '~pages/ClientSessions';
import Dashboard from '~pages/Dashboard';
import EmailConfirmation from '~pages/EmailConfirmation';
import ForgotPassword from '~pages/ForgotPassword';
import Legal from '~pages/Legal';
import Login from '~pages/Login';
import NotFound from '~pages/NotFound';
import Profile from '~pages/Profile';
import ResetPassword from '~pages/ResetPassword';
import ResetSuccess from '~pages/ResetSuccess';
import SessionForm from '~pages/SessionForm';
import SessionView from '~pages/SessionView';
import SignUp from '~pages/SignUp';
import { store } from '~store/store';

const App = () => {
  const [isI18nReady, setIsI18nReady] = useState(false);

  useEffect(() => {
    dynamicActivate('en')
      .then(() => setIsI18nReady(true))
      .catch(console.error);
  }, []);

  if (!isI18nReady) {
    return null; // or a loading spinner
  }

  return (
    <Provider store={store}>
      <I18nProvider i18n={i18n}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/confirm-email" element={<EmailConfirmation />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/reset-success" element={<ResetSuccess />} />

              {/* Protected routes */}
              <Route path="/" element={<DashboardLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="clients/new" element={<ClientForm />} />
                <Route path="clients/:id/edit" element={<ClientForm />} />
                <Route path="clients/:id/sessions" element={<ClientSessions />} />
                <Route path="clients/:id/sessions/new" element={<SessionForm />} />
                <Route path="clients/:id/sessions/:sessionId/edit" element={<SessionForm />} />
                <Route path="clients/:id/sessions/:sessionId" element={<SessionView />} />
                <Route path="profile" element={<Profile />} />
                <Route path="change-password" element={<ChangePassword />} />
                <Route path="legal" element={<Legal />} />
              </Route>

              {/* Catch all route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </I18nProvider>
    </Provider>
  );
};

export default App;

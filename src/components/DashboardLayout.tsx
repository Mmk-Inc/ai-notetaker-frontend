import React, { useState } from 'react';

import {
  LogOut, Menu, Settings, Users, X,
} from 'lucide-react';
import {
  Link, Navigate, Outlet, useLocation,
} from 'react-router-dom';

import { AppRoute } from '~common/enums/enums';
import { Button } from '~components/ui/button';
import { useAppDispatch } from '~hooks/store.hooks';
import { useGetUserQuery } from '~store/queries/user';
import { logOut } from '~store/root-reducer';

const DashboardLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { data: user, isLoading, isSuccess } = useGetUserQuery();
  const location = useLocation();
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logOut(AppRoute.SIGN_IN));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-secondary p-6 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isSuccess || !user?.id) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-secondary">
      {/* Mobile menu button */}
      {(location.pathname === '/' || location.pathname === '/profile') && (
        <div
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-md bg-white shadow-lg"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      )}

      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 z-40 h-screen w-64 
      bg-white shadow-lg transform transition-transform duration-200 ease-in-out ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0`}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center px-6 max-sm:mt-14">
            <Link to="/" className="text-2xl font-semibold text-primary-800 md:text-xl">
              SaySoft
            </Link>
          </div>

          <nav className="flex-1 space-y-1 px-4 py-4">
            <Link to="/">
              <Button
                variant="ghost"
                className="w-full justify-start
              text-gray-600 hover:text-primary-700 hover:bg-secondary"
              >
                <Users className="mr-2 h-5 w-5" />
                Clients
              </Button>
            </Link>
            <Link to="/profile">
              <Button
                variant="ghost"
                className="w-full justify-start
              text-gray-600 hover:text-primary-700 hover:bg-secondary"
              >
                <Settings className="mr-2 h-5 w-5" />
                Profile
              </Button>
            </Link>
            {/* <Link to="/legal"> */}
            {/*  <Button */}
            {/*    variant="ghost" */}
            {/*    className="w-full justify-start text-gray-600 */}
            {/*  hover:text-primary-700 hover:bg-secondary" */}
            {/*  > */}
            {/*    <FileText className="mr-2 h-5 w-5" /> */}
            {/*    Legal */}
            {/*  </Button> */}
            {/* </Link> */}
          </nav>

          <div className="border-t p-4">
            <Button
              variant="ghost"
              className="w-full justify-start text-gray-600 hover:text-red-600"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-5 w-5" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="pl-0 md:pl-64 w-full">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;

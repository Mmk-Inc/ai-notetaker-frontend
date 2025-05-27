import { Outlet, Navigate, Link, useNavigate } from "react-router-dom";
import { Button } from "~components/ui/button";
import { Users, Settings, FileText, LogOut, ChevronRight, ChevronLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { logOut } from "~store/root-reducer";
import { AppRoute } from "~common/enums/app/app-route.enum";

const DashboardLayout = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showText, setShowText] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isAuthenticated = true;

  const handleLogout = () => {
    dispatch(logOut(AppRoute.SIGN_IN));
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isExpanded) {
      // Показуємо текст через 300мс (після завершення анімації відкриття)
      timer = setTimeout(() => setShowText(true), 300);
    } else {
      // Приховуємо текст одразу при закритті
      setShowText(false);
    }
    return () => clearTimeout(timer);
  }, [isExpanded]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-secondary flex">
      {/* Sidebar */}
      <aside 
        className={`fixed left-0 top-0 h-screen bg-white shadow-lg transform transition-all duration-300 ease-in-out 
        ${isExpanded ? 'w-64' : 'w-16'} z-40`}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className={`flex h-16 items-center px-4 ${isExpanded ? 'justify-between' : 'justify-center'}`}>
            {isExpanded ? (
              <>
                <Link to="/" className={`text-2xl font-semibold text-primary-600 transition-opacity duration-300 ${showText ? 'opacity-100' : 'opacity-0'}`}>
                  DocNotes
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsExpanded(false)}
                  className="hover:bg-primary-50"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsExpanded(true)}
                className="hover:bg-primary-50"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-2 py-4">
            <Link to="/" className="block">
              <Button 
                variant="ghost" 
                className={`w-full group relative text-gray-600 hover:text-primary-600 hover:bg-primary-50
                ${isExpanded ? 'justify-start px-4' : 'justify-center px-2'}`}
              >
                <Users className={`h-5 w-5 transition-all duration-300 ${!isExpanded && 'group-hover:scale-110'}`} />
                {isExpanded && (
                  <span className={`ml-2 transition-opacity duration-300 ${showText ? 'opacity-100' : 'opacity-0'}`}>
                    Clients
                  </span>
                )}
              </Button>
            </Link>
            <Link to="/profile" className="block">
              <Button 
                variant="ghost" 
                className={`w-full group relative text-gray-600 hover:text-primary-600 hover:bg-primary-50
                ${isExpanded ? 'justify-start px-4' : 'justify-center px-2'}`}
              >
                <Settings className={`h-5 w-5 transition-all duration-300 ${!isExpanded && 'group-hover:scale-110'}`} />
                {isExpanded && (
                  <span className={`ml-2 transition-opacity duration-300 ${showText ? 'opacity-100' : 'opacity-0'}`}>
                    Profile
                  </span>
                )}
              </Button>
            </Link>
            <Link to="/legal" className="block">
              <Button 
                variant="ghost" 
                className={`w-full group relative text-gray-600 hover:text-primary-600 hover:bg-primary-50
                ${isExpanded ? 'justify-start px-4' : 'justify-center px-2'}`}
              >
                <FileText className={`h-5 w-5 transition-all duration-300 ${!isExpanded && 'group-hover:scale-110'}`} />
                {isExpanded && (
                  <span className={`ml-2 transition-opacity duration-300 ${showText ? 'opacity-100' : 'opacity-0'}`}>
                    Legal
                  </span>
                )}
              </Button>
            </Link>
          </nav>

          {/* Footer */}
          <div className="border-t p-2">
            <Button 
              variant="ghost" 
              className={`w-full group relative text-gray-600 hover:text-red-600
              ${isExpanded ? 'justify-start px-4' : 'justify-center px-2'}`}
              onClick={handleLogout}
            >
              <LogOut className={`h-5 w-5 transition-all duration-300 ${!isExpanded && 'group-hover:scale-110'}`} />
              {isExpanded && (
                <span className={`ml-2 transition-opacity duration-300 ${showText ? 'opacity-100' : 'opacity-0'}`}>
                  Logout
                </span>
              )}
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className={`flex-1 transition-all duration-300 ${isExpanded ? 'ml-64' : 'ml-16'}`}>
        <div className="container py-6 px-4">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;

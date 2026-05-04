import { Link } from 'wouter';
import { Home, Settings, Menu, X, Bell } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="bg-sidebar text-sidebar-foreground shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer hover:opacity-80 transition-opacity">
              <img src="/ishms-logo.jpeg" alt="iSHMS Logo" className="h-10 w-auto" />
              <span className="font-bold text-lg hidden sm:inline">iSHMS</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/">
              <div className="flex items-center space-x-2 hover:text-sidebar-accent transition-colors cursor-pointer">
                <Home size={20} />
                <span>Dashboard</span>
              </div>
            </Link>
            <Link href="/alerts">
              <div className="flex items-center space-x-2 hover:text-sidebar-accent transition-colors cursor-pointer">
                <Bell size={20} />
                <span>Alerts</span>
              </div>
            </Link>
            <button onClick={() => setSettingsOpen(true)} className="flex items-center space-x-2 hover:text-sidebar-accent transition-colors">
              <Settings size={20} />
              <span>Settings</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-sidebar-primary/20 rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/">
              <div className="flex items-center space-x-2 px-4 py-2 hover:bg-sidebar-primary/20 rounded-lg cursor-pointer transition-colors">
                <Home size={20} />
                <span>Dashboard</span>
              </div>
            </Link>
            <Link href="/alerts">
              <div className="flex items-center space-x-2 px-4 py-2 hover:bg-sidebar-primary/20 rounded-lg cursor-pointer transition-colors">
                <Bell size={20} />
                <span>Alerts</span>
              </div>
            </Link>
            <button onClick={() => setSettingsOpen(true)} className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-sidebar-primary/20 rounded-lg transition-colors">
              <Settings size={20} />
              <span>Settings</span>
            </button>
          </div>
        )}
      </div>

      {/* Settings Dialog */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Settings</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Theme</label>
              <Button
                variant="outline"
                onClick={toggleTheme}
                className="gap-2"
              >
                {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
              </Button>
            </div>
            <div className="text-sm text-muted-foreground">
              <p>Current Theme: <span className="font-semibold capitalize">{theme}</span></p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </nav>
  );
}

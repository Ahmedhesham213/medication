import { useState } from 'react';
import { useLocation } from 'wouter';
import { getAllPatients, getPatientsByStatus } from '@/lib/mockData';
import PatientCard from '@/components/PatientCard';
import { Filter, Search } from 'lucide-react';

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'stable' | 'critical' | 'needs_care'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getPatients = () => {
    let patients = selectedStatus === 'all' ? getAllPatients() : getPatientsByStatus(selectedStatus as any);
    
    if (searchTerm) {
      patients = patients.filter(p =>
        p.name.includes(searchTerm) || p.id.includes(searchTerm) || p.roomNumber.includes(searchTerm)
      );
    }
    
    return patients;
  };

  const patients = getPatients();
  const stableCount = getPatientsByStatus('stable').length;
  const criticalCount = getPatientsByStatus('critical').length;
  const needsCareCount = getPatientsByStatus('needs_care').length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Nursing Dashboard</h1>
          <p className="text-blue-100">Manage and monitor patient care</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-card rounded-lg p-6 shadow-sm border-l-4 border-status-stable">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-muted-foreground text-sm">Stable Patients</p>
                <p className="text-3xl font-bold text-status-stable">{stableCount}</p>
              </div>
              <div className="w-12 h-12 bg-status-stable/10 rounded-lg flex items-center justify-center">
                <span className="text-2xl">✓</span>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg p-6 shadow-sm border-l-4 border-status-critical">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-muted-foreground text-sm">Critical Cases</p>
                <p className="text-3xl font-bold text-status-critical">{criticalCount}</p>
              </div>
              <div className="w-12 h-12 bg-status-critical/10 rounded-lg flex items-center justify-center animate-pulse">
                <span className="text-2xl">!</span>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg p-6 shadow-sm border-l-4 border-status-needs-care">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-muted-foreground text-sm">Needs Care</p>
                <p className="text-3xl font-bold text-status-needs-care">{needsCareCount}</p>
              </div>
              <div className="w-12 h-12 bg-status-needs-care/10 rounded-lg flex items-center justify-center">
                <span className="text-2xl">⚠</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-card rounded-lg p-6 shadow-sm mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-3 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search patient by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-4 pr-10 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setSelectedStatus('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedStatus === 'all'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedStatus('stable')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedStatus === 'stable'
                    ? 'bg-status-stable text-white'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                Stable
              </button>
              <button
                onClick={() => setSelectedStatus('critical')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedStatus === 'critical'
                    ? 'bg-status-critical text-white'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                Critical
              </button>
              <button
                onClick={() => setSelectedStatus('needs_care')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedStatus === 'needs_care'
                    ? 'bg-status-needs-care text-white'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                Needs Care
              </button>
            </div>
          </div>
        </div>

        {/* Patients Grid */}
        {patients.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {patients.map((patient) => (
              <PatientCard
                key={patient.id}
                patient={patient}
                onClick={() => setLocation(`/patient/${patient.id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No results found</p>
          </div>
        )}
      </div>
    </div>
  );
}

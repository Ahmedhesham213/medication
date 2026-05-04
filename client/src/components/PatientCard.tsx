import { Patient } from '@/lib/mockData';
import { Heart, Wind, Thermometer, Activity } from 'lucide-react';

interface PatientCardProps {
  patient: Patient;
  onClick: () => void;
}

export default function PatientCard({ patient, onClick }: PatientCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stable':
        return 'status-stable';
      case 'critical':
        return 'status-critical animate-pulse-critical';
      case 'needs_care':
        return 'status-needs-care';
      default:
        return 'bg-gray-400';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'stable':
        return 'Stable';
      case 'critical':
        return 'Critical';
      case 'needs_care':
        return 'Needs Care';
      default:
        return 'Unknown';
    }
  };

  const getStatusInitial = (status: string) => {
    switch (status) {
      case 'stable':
        return 'S';
      case 'critical':
        return 'C';
      case 'needs_care':
        return 'N';
      default:
        return '?';
    }
  };

  return (
    <div
      onClick={onClick}
      className="patient-card cursor-pointer hover:shadow-lg transition-all duration-200 transform hover:scale-105"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`status-badge ${getStatusColor(patient.status)}`}>
            {getStatusInitial(patient.status)}
          </div>
          <div>
            <h3 className="font-bold text-lg">{patient.name}</h3>
            <p className="text-sm text-muted-foreground">
              ID: {patient.id} | Room: {patient.roomNumber}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-3 inline-block px-2 py-1 bg-secondary rounded text-xs font-medium text-muted-foreground">
        {getStatusLabel(patient.status)}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="vital-display">
          <Heart size={16} className="text-red-500 mb-1" />
          <div className="vital-value">{patient.lastVitals.heartRate}</div>
          <div className="vital-label">Heart Rate</div>
        </div>
        <div className="vital-display">
          <Thermometer size={16} className="text-orange-500 mb-1" />
          <div className="vital-value">{patient.lastVitals.temperature}°</div>
          <div className="vital-label">Temperature</div>
        </div>
        <div className="vital-display">
          <Activity size={16} className="text-blue-500 mb-1" />
          <div className="vital-value">{patient.lastVitals.oxygenSaturation}%</div>
          <div className="vital-label">Oxygen</div>
        </div>
        <div className="vital-display">
          <Wind size={16} className="text-green-500 mb-1" />
          <div className="vital-value">{patient.lastVitals.respiratoryRate}</div>
          <div className="vital-label">Respiration</div>
        </div>
      </div>

      <div className="text-xs text-muted-foreground">
        Last Updated: Now
      </div>
    </div>
  );
}

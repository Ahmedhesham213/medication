import { useState } from 'react';
import { useLocation } from 'wouter';
import { getPatientById } from '@/lib/mockData';
import { ArrowRight, Heart, Pill, FileText } from 'lucide-react';

export default function PatientDetails({ params }: { params: { id: string } }) {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<'vitals' | 'care' | 'medication'>('vitals');
  
  const patient = getPatientById(params.id);

  if (!patient) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-muted-foreground mb-4">Patient not found</p>
          <button
            onClick={() => setLocation('/')}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stable':
        return 'bg-status-stable';
      case 'critical':
        return 'bg-status-critical';
      case 'needs_care':
        return 'bg-status-needs-care';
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

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => setLocation('/')}
            className="flex items-center space-x-2 mb-4 hover:opacity-80 transition-opacity"
          >
            <ArrowRight size={20} />
            <span>Back</span>
          </button>
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h1 className="text-3xl font-bold">{patient.name}</h1>
              <p className="text-blue-100">ID: {patient.id} | Room: {patient.roomNumber}</p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <div className={`${getStatusColor(patient.status)} text-white px-4 py-2 rounded-lg font-bold`}>
                {getStatusLabel(patient.status)}
              </div>
              <button
                onClick={() => setLocation(`/patient/${patient.id}/isbar`)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-600"
              >
                Open ISBAR Handover
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Patient Info */}
        <div className="bg-card rounded-lg p-6 shadow-sm mb-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-muted-foreground text-sm">Age</p>
            <p className="text-2xl font-bold">{patient.age}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Gender</p>
            <p className="text-2xl font-bold">{patient.gender === 'M' ? 'Male' : 'Female'}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Admission Date</p>
            <p className="text-lg font-bold">{patient.admissionDate}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Notes</p>
            <p className="text-sm">{patient.notes}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-card rounded-lg shadow-sm overflow-hidden">
          <div className="flex border-b border-border">
            <button
              onClick={() => setActiveTab('vitals')}
              className={`flex-1 px-6 py-4 font-medium transition-colors flex items-center justify-center space-x-2 ${
                activeTab === 'vitals'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-secondary'
              }`}
            >
              <Heart size={20} />
              <span>Vital Signs</span>
            </button>
            <button
              onClick={() => setActiveTab('care')}
              className={`flex-1 px-6 py-4 font-medium transition-colors flex items-center justify-center space-x-2 ${
                activeTab === 'care'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-secondary'
              }`}
            >
              <FileText size={20} />
              <span>Care Report</span>
            </button>
            <button
              onClick={() => setActiveTab('medication')}
              className={`flex-1 px-6 py-4 font-medium transition-colors flex items-center justify-center space-x-2 ${
                activeTab === 'medication'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-secondary'
              }`}
            >
              <Pill size={20} />
              <span>Medications</span>
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'vitals' && (
              <div>
                <h3 className="text-xl font-bold mb-6">Current Vital Signs</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="vital-display">
                    <Heart size={24} className="text-red-500 mb-2" />
                    <div className="vital-value">{patient.lastVitals.heartRate}</div>
                    <div className="vital-label">Heart Rate (bpm)</div>
                  </div>
                  <div className="vital-display">
                    <div className="text-2xl mb-2">🌡️</div>
                    <div className="vital-value">{patient.lastVitals.temperature}°C</div>
                    <div className="vital-label">Temperature</div>
                  </div>
                  <div className="vital-display">
                    <div className="text-2xl mb-2">📊</div>
                    <div className="vital-value">{patient.lastVitals.bloodPressure}</div>
                    <div className="vital-label">Blood Pressure (mmHg)</div>
                  </div>
                  <div className="vital-display">
                    <div className="text-2xl mb-2">💨</div>
                    <div className="vital-value">{patient.lastVitals.oxygenSaturation}%</div>
                    <div className="vital-label">Oxygen Saturation</div>
                  </div>
                  <div className="vital-display">
                    <div className="text-2xl mb-2">🫁</div>
                    <div className="vital-value">{patient.lastVitals.respiratoryRate}</div>
                    <div className="vital-label">Respiratory Rate (breaths/min)</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'care' && (
              <div>
                <h3 className="text-xl font-bold mb-6">Care Report</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-muted-foreground text-sm mb-2">Medical Notes</p>
                    <p className="text-foreground">{patient.notes}</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-muted-foreground text-sm mb-2">Admission Date</p>
                    <p className="text-foreground">{patient.admissionDate}</p>
                  </div>
                  <button className="w-full mt-6 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                    Add New Note
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'medication' && (
              <div>
                <h3 className="text-xl font-bold mb-6">Prescribed Medications</h3>
                <div className="space-y-4">
                  {patient.medications.map((med) => (
                    <div key={med.id} className="p-4 border border-border rounded-lg hover:bg-secondary transition-colors">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-bold text-lg">{med.name}</h4>
                          <p className="text-sm text-muted-foreground">Dosage: {med.dosage}</p>
                        </div>
                        <button
                          onClick={() => setLocation(`/patient/${patient.id}/medication/${med.id}`)}
                          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                        >
                          Administer Now
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <p className="text-muted-foreground">Frequency</p>
                          <p className="font-medium">{med.frequency}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Route</p>
                          <p className="font-medium">{med.route}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Prescribed By</p>
                          <p className="font-medium">{med.prescribedBy}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Date</p>
                          <p className="font-medium">{med.prescribedDate}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useLocation } from 'wouter';
import { getPatientById } from '@/lib/mockData';
import ISBARModule from '@/components/ISBARModule';
import { ArrowRight } from 'lucide-react';

export default function ISBARPage({ params }: { params: { id: string } }) {
  const [, setLocation] = useLocation();
  const patient = getPatientById(params.id);

  if (!patient) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center px-4">
          <p className="text-lg text-muted-foreground mb-4">Patient not found</p>
          <button
            onClick={() => setLocation('/')}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setLocation(`/patient/${patient.id}`)}
            className="flex items-center space-x-2 mb-4 hover:opacity-80 transition-opacity"
          >
            <ArrowRight size={20} />
            <span>Back</span>
          </button>
          <h1 className="text-3xl font-bold">ISBAR Handover</h1>
          <p className="text-blue-100 mt-2">Dedicated escalation workflow for the nurse handover module.</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ISBARModule patient={patient} />
      </div>
    </div>
  );
}

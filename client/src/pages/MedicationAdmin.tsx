import { useState } from 'react';
import { useLocation } from 'wouter';
import { getPatientById } from '@/lib/mockData';
import { ArrowRight, Check } from 'lucide-react';

export default function MedicationAdmin({ params }: { params: { id: string; medicationId: string } }) {
  const [, setLocation] = useLocation();
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [amountGiven, setAmountGiven] = useState('');

  const patient = getPatientById(params.id);
  const medication = patient?.medications.find(m => m.id === params.medicationId);

  if (!patient || !medication) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-muted-foreground mb-4">Data not found</p>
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setLocation(`/patient/${patient.id}`);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-status-stable rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={32} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Medication Administered Successfully</h2>
          <p className="text-muted-foreground mb-4">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setLocation(`/patient/${patient.id}`)}
            className="flex items-center space-x-2 mb-4 hover:opacity-80 transition-opacity"
          >
            <ArrowRight size={20} />
            <span>Back</span>
          </button>
          <h1 className="text-3xl font-bold">Administer Medication</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Patient Info */}
        <div className="bg-card rounded-lg p-6 shadow-sm mb-8">
          <h2 className="text-xl font-bold mb-4">Patient Information</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-muted-foreground text-sm">Name</p>
              <p className="font-bold">{patient.name}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">ID</p>
              <p className="font-bold">{patient.id}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Room</p>
              <p className="font-bold">{patient.roomNumber}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Age</p>
              <p className="font-bold">{patient.age}</p>
            </div>
          </div>
        </div>

        {/* Medication Info */}
        <div className="bg-card rounded-lg p-6 shadow-sm mb-8">
          <h2 className="text-xl font-bold mb-4">Medication Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Medication Name</p>
              <p className="text-2xl font-bold text-primary">{medication.name}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-1">Prescribed Dosage</p>
              <p className="text-2xl font-bold">{medication.dosage}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-1">Frequency</p>
              <p className="text-lg font-bold">{medication.frequency}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-1">Route</p>
              <p className="text-lg font-bold">{medication.route}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-1">Prescribed By</p>
              <p className="text-lg font-bold">{medication.prescribedBy}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-1">Prescription Date</p>
              <p className="text-lg font-bold">{medication.prescribedDate}</p>
            </div>
          </div>
        </div>

        {/* Medication Administration Form */}
        <div className="bg-card rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-6">Record Medication Administration</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Safety Checks */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h3 className="font-bold mb-4 text-blue-900 dark:text-blue-100">Safety Verification Checklist</h3>
              <div className="space-y-3">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm">Verified patient identity</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm">Verified medication name and dosage</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm">Verified medication expiration date</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm">Verified no allergies</span>
                </label>
              </div>
            </div>

            {/* Amount Given */}
            <div>
              <label className="block text-sm font-medium mb-2">Amount Administered</label>
              <input
                type="text"
                value={amountGiven}
                onChange={(e) => setAmountGiven(e.target.value)}
                placeholder={`e.g., ${medication.dosage}`}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input"
              />
            </div>

            {/* Time */}
            <div>
              <label className="block text-sm font-medium mb-2">Time of Administration</label>
              <input
                type="time"
                defaultValue={new Date().toTimeString().slice(0, 5)}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium mb-2">Additional Notes (Optional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any relevant observations or comments..."
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input h-24 resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-status-stable text-white rounded-lg font-bold hover:bg-status-stable/90 transition-colors flex items-center justify-center space-x-2"
              >
                <Check size={20} />
                <span>Confirm Medication Administration</span>
              </button>
              <button
                type="button"
                onClick={() => setLocation(`/patient/${patient.id}`)}
                className="flex-1 px-6 py-3 bg-secondary text-foreground rounded-lg font-bold hover:bg-secondary/80 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

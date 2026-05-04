import { useState } from 'react';
import { useLocation } from 'wouter';
import { getAllAlerts, getUnreadAlerts, markAlertAsRead } from '@/lib/mockData';
import { AlertCircle, CheckCircle, Clock, Info, ArrowRight } from 'lucide-react';

export default function Alerts() {
  const [, setLocation] = useLocation();
  const [filter, setFilter] = useState<'all' | 'unread' | 'high' | 'medium' | 'low'>('all');

  const getFilteredAlerts = () => {
    let alerts = getAllAlerts();
    
    if (filter === 'unread') {
      alerts = getUnreadAlerts();
    } else if (filter === 'high') {
      alerts = alerts.filter(a => a.priority === 'high');
    } else if (filter === 'medium') {
      alerts = alerts.filter(a => a.priority === 'medium');
    } else if (filter === 'low') {
      alerts = alerts.filter(a => a.priority === 'low');
    }
    
    return alerts;
  };

  const alerts = getFilteredAlerts();
  const unreadCount = getUnreadAlerts().length;

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'vitals':
        return <AlertCircle className="text-red-500" size={20} />;
      case 'medication':
        return <Clock className="text-blue-500" size={20} />;
      case 'task':
        return <CheckCircle className="text-yellow-500" size={20} />;
      case 'notification':
        return <Info className="text-green-500" size={20} />;
      default:
        return <Info size={20} />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getAlertTypeLabel = (type: string) => {
    switch (type) {
      case 'vitals':
        return 'Vital Signs';
      case 'medication':
        return 'Medication';
      case 'task':
        return 'Task';
      case 'notification':
        return 'Notification';
      default:
        return 'Alert';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Alerts & Notifications</h1>
          <p className="text-blue-100">
            {unreadCount > 0 ? `You have ${unreadCount} unread alert${unreadCount !== 1 ? 's' : ''}` : 'All alerts read'}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Buttons */}
        <div className="bg-card rounded-lg p-6 shadow-sm mb-8">
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground hover:bg-secondary/80'
              }`}
            >
              All Alerts
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'unread'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground hover:bg-secondary/80'
              }`}
            >
              Unread ({unreadCount})
            </button>
            <button
              onClick={() => setFilter('high')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'high'
                  ? 'bg-red-600 text-white'
                  : 'bg-secondary text-foreground hover:bg-secondary/80'
              }`}
            >
              High Priority
            </button>
            <button
              onClick={() => setFilter('medium')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'medium'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-secondary text-foreground hover:bg-secondary/80'
              }`}
            >
              Medium Priority
            </button>
            <button
              onClick={() => setFilter('low')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'low'
                  ? 'bg-green-600 text-white'
                  : 'bg-secondary text-foreground hover:bg-secondary/80'
              }`}
            >
              Low Priority
            </button>
          </div>
        </div>

        {/* Alerts List */}
        {alerts.length > 0 ? (
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`bg-card rounded-lg p-6 shadow-sm border-l-4 transition-all hover:shadow-md cursor-pointer ${
                  alert.priority === 'high'
                    ? 'border-red-500'
                    : alert.priority === 'medium'
                    ? 'border-yellow-500'
                    : 'border-green-500'
                } ${!alert.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
                onClick={() => {
                  if (!alert.read) {
                    markAlertAsRead(alert.id);
                  }
                  setLocation(`/patient/${alert.patientId}`);
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="mt-1">
                      {getAlertIcon(alert.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-lg">{alert.title}</h3>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(alert.priority)}`}>
                          {alert.priority.toUpperCase()}
                        </span>
                        <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200">
                          {getAlertTypeLabel(alert.type)}
                        </span>
                        {!alert.read && (
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        )}
                      </div>
                      <p className="text-muted-foreground mb-2">{alert.description}</p>
                      <div className="flex items-center justify-between text-sm">
                        <div className="text-muted-foreground">
                          <span className="font-medium">Patient:</span> {alert.patientName} (ID: {alert.patientId})
                        </div>
                        <span className="text-xs text-muted-foreground">{formatTime(alert.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <ArrowRight className="text-muted-foreground" size={20} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-card rounded-lg">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">No alerts to display</p>
            <p className="text-muted-foreground text-sm mt-2">All systems are running smoothly</p>
          </div>
        )}
      </div>
    </div>
  );
}

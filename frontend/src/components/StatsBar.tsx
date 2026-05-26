import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Clock, Zap } from 'lucide-react';
import { TicketStats } from '../types';

interface StatsBarProps {
  stats?: TicketStats;
  isLoading?: boolean;
}

export const StatsBar: React.FC<StatsBarProps> = ({ 
  stats = { total: 0, byStatus: { open: 0, in_progress: 0, resolved: 0, closed: 0 }, breached: 0 }, 
  isLoading = false 
}) => {
  const statItems = [
    {
      label: 'Total',
      value: stats.total,
      icon: Zap,
      color: 'from-blue-600 to-blue-500',
    },
    {
      label: 'Open',
      value: stats.byStatus.open || 0,
      icon: Clock,
      color: 'from-amber-600 to-amber-500',
    },
    {
      label: 'In Progress',
      value: stats.byStatus.in_progress || 0,
      icon: CheckCircle,
      color: 'from-purple-600 to-purple-500',
    },
    {
      label: 'SLA Breached',
      value: stats.breached,
      icon: AlertTriangle,
      color: 'from-red-600 to-red-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative group"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 rounded-lg blur transition-opacity duration-300`}
            />
            <div className="relative bg-gradient-to-br from-surface/40 to-surface/20 backdrop-blur-xl border border-white/5 group-hover:border-white/10 rounded-lg p-4 transition-all">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-gray-400 font-medium">{item.label}</p>
                  <motion.p
                    key={item.value}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', damping: 8 }}
                    className={`text-2xl font-bold mt-1 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}
                  >
                    {isLoading ? '—' : item.value}
                  </motion.p>
                </div>
                <Icon className={`w-5 h-5 text-white/30 group-hover:text-white/50 transition`} />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Priority, Status } from '../types';

interface FiltersProps {
  status: Status | null;
  priority: string | null;
  breachedOnly: boolean;
  onStatusChange: (status: Status | null) => void;
  onPriorityChange: (priority: string | null) => void;
  onBreachedChange: (breached: boolean) => void;
  onClear: () => void;
}

export const Filters: React.FC<FiltersProps> = ({
  status,
  priority,
  breachedOnly,
  onStatusChange,
  onPriorityChange,
  onBreachedChange,
  onClear,
}) => {
  const hasActive = status || priority || breachedOnly;

  return (
    <motion.div
      layout
      className="bg-gradient-to-r from-surface/40 to-surface/20 backdrop-blur-xl border border-white/5 rounded-lg p-4 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">Filters</h3>
        {hasActive && (
          <button
            onClick={onClear}
            className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition-colors"
          >
            <X className="w-3 h-3" />
            Clear
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Status Filter */}
        <div>
          <label className="block text-xs text-gray-400 font-medium mb-2">Status</label>
          <select
            value={status || ''}
            onChange={(e) => onStatusChange((e.target.value as Status) || null)}
            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded text-sm text-white focus:outline-none focus:border-blue-500/50 transition"
          >
            <option value="">All</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        {/* Priority Filter */}
        <div>
          <label className="block text-xs text-gray-400 font-medium mb-2">Priority</label>
          <select
            value={priority || ''}
            onChange={(e) => onPriorityChange(e.target.value || null)}
            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded text-sm text-white focus:outline-none focus:border-blue-500/50 transition"
          >
            <option value="">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        {/* SLA Breached Filter */}
        <div>
          <label className="block text-xs text-gray-400 font-medium mb-2">SLA Status</label>
          <button
            onClick={() => onBreachedChange(!breachedOnly)}
            className={`w-full px-3 py-2 rounded text-sm font-medium transition-all ${
              breachedOnly
                ? 'bg-red-500/20 border border-red-500/50 text-red-400'
                : 'bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10'
            }`}
          >
            {breachedOnly ? '🔴 Breached Only' : 'All'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

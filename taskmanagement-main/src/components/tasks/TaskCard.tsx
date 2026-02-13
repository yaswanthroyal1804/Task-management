import { Calendar, Edit2, Trash2, CheckCircle2, Circle, Clock } from 'lucide-react';
import { Task } from '../../types';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task['status']) => void;
}

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const priorityColors = {
    low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    high: 'bg-red-500/20 text-red-400 border-red-500/30',
  };

  const statusColors = {
    pending: 'bg-gray-500/20 text-gray-400',
    in_progress: 'bg-cyan-500/20 text-cyan-400',
    completed: 'bg-green-500/20 text-green-400',
  };

  const categoryIcons = {
    work: '💼',
    study: '📚',
    personal: '👤',
    fitness: '💪',
    other: '📌',
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isOverdue = task.due_date && new Date(task.due_date) < new Date() && task.status !== 'completed';

  return (
    <Card hover className="group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-2xl">{categoryIcons[task.category]}</span>
            <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[task.status]}`}>
              {task.status.replace('_', ' ')}
            </span>
            <span className={`px-2 py-1 rounded text-xs font-medium border ${priorityColors[task.priority]}`}>
              {task.priority}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">{task.title}</h3>
          {task.description && (
            <p className="text-sm text-gray-400 line-clamp-2">{task.description}</p>
          )}
        </div>

        <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(task)}
            className="!p-2"
          >
            <Edit2 size={16} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(task.id)}
            className="!p-2 hover:!bg-red-500/10 hover:!text-red-500"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-800">
        <div className="flex items-center space-x-3 text-sm text-gray-400">
          {task.due_date && (
            <div className={`flex items-center space-x-1 ${isOverdue ? 'text-red-400' : ''}`}>
              <Calendar size={14} />
              <span>{formatDate(task.due_date)}</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2">
          {task.status !== 'completed' && (
            <button
              onClick={() => onStatusChange(task.id, task.status === 'pending' ? 'in_progress' : 'completed')}
              className="flex items-center space-x-1 text-sm text-cyan-500 hover:text-cyan-400 transition-colors"
            >
              {task.status === 'pending' ? (
                <>
                  <Clock size={16} />
                  <span>Start</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={16} />
                  <span>Complete</span>
                </>
              )}
            </button>
          )}
          {task.status === 'completed' && (
            <button
              onClick={() => onStatusChange(task.id, 'pending')}
              className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-400 transition-colors"
            >
              <Circle size={16} />
              <span>Reopen</span>
            </button>
          )}
        </div>
      </div>
    </Card>
  );
}

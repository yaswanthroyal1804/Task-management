import { useMemo } from 'react';
import { CheckCircle2, Clock, AlertCircle, TrendingUp, Calendar } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { useAuth } from '../contexts/AuthContext';
import { StatCard } from '../components/dashboard/StatCard';
import { TaskCard } from '../components/tasks/TaskCard';
import { Card } from '../components/ui/Card';
import { Task } from '../types';

export function Dashboard() {
  const { tasks, loading, updateTask, deleteTask } = useTasks();
  const { user } = useAuth();

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
    const pending = tasks.filter((t) => t.status === 'pending').length;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);

    const upcoming = tasks.filter((t) => {
      if (!t.due_date || t.status === 'completed') return false;
      const dueDate = new Date(t.due_date);
      return dueDate >= today && dueDate <= nextWeek;
    }).length;

    const overdue = tasks.filter((t) => {
      if (!t.due_date || t.status === 'completed') return false;
      const dueDate = new Date(t.due_date);
      return dueDate < today;
    }).length;

    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, inProgress, pending, upcoming, overdue, completionRate };
  }, [tasks]);

  const recentTasks = useMemo(() => {
    return [...tasks]
      .filter((t) => t.status !== 'completed')
      .sort((a, b) => {
        if (!a.due_date && !b.due_date) return 0;
        if (!a.due_date) return 1;
        if (!b.due_date) return -1;
        return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
      })
      .slice(0, 6);
  }, [tasks]);

  const handleEditTask = (task: Task) => {
    console.log('Edit task:', task);
  };

  const handleStatusChange = async (id: string, status: Task['status']) => {
    await updateTask(id, { status });
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const userName = user?.email?.split('@')[0] || 'User';

  if (loading) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center h-96">
          <div className="inline-block w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            {getGreeting()}, {userName}! 👋
          </h1>
          <p className="text-gray-400">Here's what's happening with your tasks today</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Tasks"
            value={stats.total}
            icon={<TrendingUp size={24} className="text-cyan-500" />}
            color="bg-cyan-500/10"
          />
          <StatCard
            title="Completed"
            value={stats.completed}
            icon={<CheckCircle2 size={24} className="text-green-500" />}
            color="bg-green-500/10"
            subtitle={`${stats.completionRate}% completion rate`}
          />
          <StatCard
            title="In Progress"
            value={stats.inProgress}
            icon={<Clock size={24} className="text-yellow-500" />}
            color="bg-yellow-500/10"
          />
          <StatCard
            title="Pending"
            value={stats.pending}
            icon={<AlertCircle size={24} className="text-gray-500" />}
            color="bg-gray-500/10"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Upcoming This Week</h3>
              <Calendar size={20} className="text-cyan-500" />
            </div>
            <div className="text-center py-6">
              <p className="text-4xl font-bold text-cyan-500 mb-2">{stats.upcoming}</p>
              <p className="text-sm text-gray-400">tasks due in the next 7 days</p>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Overdue Tasks</h3>
              <AlertCircle size={20} className="text-red-500" />
            </div>
            <div className="text-center py-6">
              <p className="text-4xl font-bold text-red-500 mb-2">{stats.overdue}</p>
              <p className="text-sm text-gray-400">tasks past their deadline</p>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Completion Rate</h3>
              <TrendingUp size={20} className="text-green-500" />
            </div>
            <div className="text-center py-6">
              <p className="text-4xl font-bold text-green-500 mb-2">{stats.completionRate}%</p>
              <p className="text-sm text-gray-400">of all tasks completed</p>
            </div>
            <div className="mt-4 bg-gray-800 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-green-500 to-cyan-500 h-full transition-all duration-500"
                style={{ width: `${stats.completionRate}%` }}
              />
            </div>
          </Card>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Priority Tasks</h2>
            <p className="text-sm text-gray-400">
              {recentTasks.length} active {recentTasks.length === 1 ? 'task' : 'tasks'}
            </p>
          </div>

          {recentTasks.length === 0 ? (
            <Card>
              <div className="text-center py-12">
                <CheckCircle2 size={48} className="text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg mb-2">All caught up!</p>
                <p className="text-gray-500 text-sm">You have no pending tasks at the moment</p>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={deleteTask}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

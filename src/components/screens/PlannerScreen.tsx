import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CalendarDays,
  Check,
  Clock,
  Edit3,
  Flag,
  List,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  DayKey,
  PlannerTask,
  TaskPriority,
  WorkloadClusterAlert,
} from '../../types/mindshield';
import { TODAY_DAY_KEY, TODAY_ISO, WEEK_DAYS } from '../../data/seedData';
import {
  mapIsoDateToDayKey,
  validatePlannerTaskInput,
} from '../../utils/wellnessEngine';
import { ModalSheet } from '../ui/ModalSheet';

interface PlannerScreenProps {
  tasks: PlannerTask[];
  clusterAlert: WorkloadClusterAlert | null;
  onAddTask: (task: Omit<PlannerTask, 'id' | 'completed'>) => void;
  onUpdateTask: (task: PlannerTask) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onPromoteToTodayFocus: (task: PlannerTask) => void;
  onNotify: (message: string) => void;
}

const PRIORITY_META: Record<TaskPriority, { label: string; colorClass: string }> = {
  high: { label: 'High priority', colorClass: 'text-[#9C5237]' },
  medium: { label: 'Medium priority', colorClass: 'text-[#5547B8]' },
  low: { label: 'Low priority', colorClass: 'text-[#2D6E52]' },
};

export function PlannerScreen({
  tasks,
  clusterAlert,
  onAddTask,
  onUpdateTask,
  onToggleTask,
  onDeleteTask,
  onPromoteToTodayFocus,
  onNotify,
}: PlannerScreenProps) {
  const [viewMode, setViewMode] = useState<'week' | 'agenda'>('week');
  const [selectedDay, setSelectedDay] = useState<DayKey | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('all');

  // Add/Edit modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<PlannerTask | null>(null);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState('2026-12-03');
  const [dueTime, setDueTime] = useState('5:00 PM');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [notes, setNotes] = useState('');
  const [formErrors, setFormErrors] = useState<{
    title?: string;
    subject?: string;
    dueDate?: string;
  }>({});

  // Delete confirmation state
  const [confirmDeleteTask, setConfirmDeleteTask] = useState<PlannerTask | null>(null);

  const openAddModal = (prefillDate?: string) => {
    setEditingTask(null);
    setTitle('');
    setSubject('');
    setDueDate(prefillDate ?? '2026-12-03');
    setDueTime('5:00 PM');
    setPriority('medium');
    setNotes('');
    setFormErrors({});
    setModalOpen(true);
  };

  const openEditModal = (task: PlannerTask) => {
    setEditingTask(task);
    setTitle(task.title);
    setSubject(task.subject);
    setDueDate(task.dueDate);
    setDueTime(task.dueTime);
    setPriority(task.priority);
    setNotes(task.notes ?? '');
    setFormErrors({});
    setModalOpen(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validatePlannerTaskInput(
      { title, subject, dueDate, dueTime, priority },
      TODAY_ISO
    );

    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    const mappedDay = mapIsoDateToDayKey(dueDate);
    if (editingTask) {
      onUpdateTask({
        ...editingTask,
        title: title.trim(),
        subject: subject.trim(),
        dueDate,
        dueDay: mappedDay,
        dueTime: dueTime.trim() || '11:59 PM',
        priority,
        notes: notes.trim(),
      });
    } else {
      onAddTask({
        title: title.trim(),
        subject: subject.trim(),
        dueDate,
        dueDay: mappedDay,
        dueTime: dueTime.trim() || '11:59 PM',
        priority,
        notes: notes.trim(),
      });
    }
    setModalOpen(false);
  };

  const tasksByDay = useMemo(() => {
    const map: Record<DayKey, PlannerTask[]> = {
      Mon: [],
      Tue: [],
      Wed: [],
      Thu: [],
      Fri: [],
      Sat: [],
      Sun: [],
    };
    for (const t of tasks) {
      map[t.dueDay]?.push(t);
    }
    return map;
  }, [tasks]);

  const displayedTasks = useMemo(() => {
    let filtered =
      viewMode === 'week' && selectedDay
        ? tasks.filter((t) => t.dueDay === selectedDay)
        : tasks;

    if (statusFilter === 'active') {
      filtered = filtered.filter((t) => !t.completed);
    } else if (statusFilter === 'completed') {
      filtered = filtered.filter((t) => t.completed);
    }

    return [...filtered].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return a.dueDate.localeCompare(b.dueDate);
    });
  }, [tasks, viewMode, selectedDay, statusFilter]);

  const busyDaySampleTask = useMemo(() => {
    if (!clusterAlert) return tasks.find((t) => !t.completed) ?? null;
    return (
      tasks.find((t) => !t.completed && t.dueDay === clusterAlert.busyDay) ??
      tasks.find((t) => !t.completed) ??
      null
    );
  }, [clusterAlert, tasks]);

  const handleStartOneToday = () => {
    if (!busyDaySampleTask) return;
    onPromoteToTodayFocus(busyDaySampleTask);
  };

  const handleMoveStudySession = () => {
    if (!busyDaySampleTask) return;
    // Move Thursday task's prep earlier to Wednesday gently
    const wed = WEEK_DAYS.find((d) => d.key === 'Wed')!;
    onUpdateTask({
      ...busyDaySampleTask,
      dueDate: wed.isoDate,
      dueDay: wed.key,
    });
    onNotify(`Moved "${busyDaySampleTask.title}" study target to Wednesday to lighten Thursday.`);
  };

  const handleBreakIntoSteps = () => {
    if (!busyDaySampleTask) return;
    const wed = WEEK_DAYS.find((d) => d.key === 'Wed')!;
    onAddTask({
      subject: busyDaySampleTask.subject,
      title: `Draft outline for ${busyDaySampleTask.title}`,
      dueDate: wed.isoDate,
      dueDay: wed.key,
      dueTime: '4:00 PM',
      priority: 'low',
      notes: 'Smaller warm-up step created to spread out workload.',
    });
  };

  const formatDueLabel = (task: PlannerTask) => {
    const dayObj = WEEK_DAYS.find((d) => d.key === task.dueDay);
    const dayLabel = dayObj ? dayObj.full : task.dueDate;
    return task.dueTime ? `Due ${dayLabel}, ${task.dueTime}` : `Due ${dayLabel}`;
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <header className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-[24px] sm:text-[28px] font-extrabold tracking-tight text-[#172338]">
            My planner
          </h1>
          <p className="text-[14px] sm:text-[15px] text-[#5E687B] mt-0.5">
            Stay ahead, without doing it all at once.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openAddModal()}
          className="min-h-[44px] px-4 py-2.5 rounded-[14px] bg-[#24324A] hover:bg-[#172338] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add task</span>
        </button>
      </header>

      {/* View Switcher & Calendar */}
      <section
        aria-label="Weekly schedule calendar"
        className="rounded-[24px] bg-white border border-[#E9ECF2] p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex items-center p-1 rounded-xl bg-[#F1F3F9]"
            role="tablist"
            aria-label="Planner view mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'week'}
              onClick={() => setViewMode('week')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                viewMode === 'week'
                  ? 'bg-white text-[#172338] shadow-xs'
                  : 'text-[#7B8496] hover:text-[#253047]'
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Week view</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'agenda'}
              onClick={() => {
                setViewMode('agenda');
                setSelectedDay(null);
              }}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                viewMode === 'agenda'
                  ? 'bg-white text-[#172338] shadow-xs'
                  : 'text-[#7B8496] hover:text-[#253047]'
              }`}
            >
              <List className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Agenda view</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#7B8496]">
            <span>Nov 30 – Dec 6</span>
            {selectedDay && viewMode === 'week' && (
              <button
                type="button"
                onClick={() => setSelectedDay(null)}
                className="font-semibold text-[#5547B8] hover:underline min-h-[36px] px-1"
              >
                Show all week
              </button>
            )}
          </div>
        </div>

        {/* Mon - Sun Interactive Strip */}
        {viewMode === 'week' && (
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {WEEK_DAYS.map((day) => {
              const dayTasks = tasksByDay[day.key] ?? [];
              const pendingCount = dayTasks.filter((t) => !t.completed).length;
              const hasHighPriority = dayTasks.some((t) => !t.completed && t.priority === 'high');
              const isToday = day.key === TODAY_DAY_KEY;
              const isSelected = selectedDay === day.key;

              return (
                <button
                  key={day.key}
                  type="button"
                  onClick={() => setSelectedDay(isSelected ? null : day.key)}
                  aria-pressed={isSelected}
                  aria-label={`${day.full} ${day.dateNum}, ${pendingCount} upcoming deadline${pendingCount === 1 ? '' : 's'}`}
                  className={`min-h-[72px] rounded-2xl py-2 px-1 flex flex-col items-center justify-between transition-colors border ${
                    isSelected
                      ? 'bg-[#24324A] text-white border-[#24324A]'
                      : isToday
                      ? 'bg-[#E9E5FF]/55 text-[#172338] border-[#D3CBFA]'
                      : 'bg-[#FAFBFD] text-[#253047] border-transparent hover:border-[#DCE1EC]'
                  }`}
                >
                  <span
                    className={`text-[11px] font-semibold ${
                      isSelected ? 'text-white/80' : 'text-[#7B8496]'
                    }`}
                  >
                    {day.key}
                  </span>
                  <span className="text-[15px] font-bold tabular-nums">{day.dateNum}</span>
                  <div className="h-3 flex items-center justify-center gap-1">
                    {pendingCount > 0 ? (
                      <>
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isSelected
                              ? 'bg-white'
                              : hasHighPriority
                              ? 'bg-[#C97B5A]'
                              : 'bg-[#8578E8]'
                          }`}
                        />
                        {pendingCount > 1 && (
                          <span
                            className={`text-[10px] font-bold tabular-nums ${
                              isSelected ? 'text-white/90' : 'text-[#5A657A]'
                            }`}
                          >
                            {pendingCount}
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="text-[10px] text-transparent">·</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Non-alarming Workload Cluster Insight */}
      {clusterAlert && (
        <section
          aria-label="Workload balance insight"
          className="rounded-[22px] bg-[#FBF8F3] border border-[#EDE3D5] p-5 space-y-3"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-2xl bg-[#EFE6D8] text-[#7D5836] flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-[15px] font-bold text-[#172338] leading-snug">
                {clusterAlert.headline}
              </h2>
              <p className="text-[13px] text-[#5A657A] mt-0.5 leading-relaxed">
                {clusterAlert.detail}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pl-0 sm:pl-12">
            <button
              type="button"
              onClick={handleStartOneToday}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white hover:bg-[#F3EFE8] border border-[#E2D9CB] text-xs font-semibold text-[#24324A] transition-colors whitespace-nowrap"
            >
              Start one task today
            </button>
            <button
              type="button"
              onClick={handleMoveStudySession}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white hover:bg-[#F3EFE8] border border-[#E2D9CB] text-xs font-semibold text-[#24324A] transition-colors whitespace-nowrap"
            >
              Move a study session
            </button>
            <button
              type="button"
              onClick={handleBreakIntoSteps}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white hover:bg-[#F3EFE8] border border-[#E2D9CB] text-xs font-semibold text-[#24324A] transition-colors whitespace-nowrap"
            >
              Break a task into smaller steps
            </button>
          </div>
        </section>
      )}

      {/* Deadline List */}
      <section aria-labelledby="deadlines-heading" className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <h2 id="deadlines-heading" className="text-[17px] font-bold text-[#172338]">
              {selectedDay && viewMode === 'week'
                ? `${WEEK_DAYS.find((d) => d.key === selectedDay)?.full}'s deadlines`
                : viewMode === 'agenda'
                ? 'Weekly agenda'
                : 'Upcoming deadlines'}
            </h2>
            <p className="text-xs font-medium text-[#5E687B] tabular-nums mt-0.5">
              {tasks.filter((t) => !t.completed).length} active ·{' '}
              {tasks.filter((t) => t.completed).length} completed
            </p>
          </div>

          {/* Quick Status Filter */}
          <div
            className="inline-flex items-center p-1 rounded-[12px] bg-[#EEF1F7]"
            role="group"
            aria-label="Filter deadlines by status"
          >
            {(['all', 'active', 'completed'] as const).map((filterKey) => {
              const active = statusFilter === filterKey;
              return (
                <button
                  key={filterKey}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setStatusFilter(filterKey)}
                  className={`min-h-[34px] px-3 py-1 rounded-[9px] text-xs font-semibold capitalize transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#172338] shadow-xs'
                      : 'text-[#5E687B] hover:text-[#172338]'
                  }`}
                >
                  {filterKey}
                </button>
              );
            })}
          </div>
        </div>

        {displayedTasks.length === 0 ? (
          <div className="rounded-[22px] bg-white border border-[#E9ECF2] p-8 text-center space-y-2.5">
            <p className="text-[15px] font-bold text-[#172338]">
              {statusFilter === 'completed'
                ? 'No completed deadlines yet.'
                : selectedDay
                ? 'This day looks open.'
                : 'All caught up for this view.'}
            </p>
            <p className="text-sm text-[#5E687B] max-w-sm mx-auto">
              {statusFilter !== 'all'
                ? 'Switch back to All to see your full schedule, or add a new task.'
                : 'Enjoy the breathing room, or add a small study task to spread out a busier day.'}
            </p>
            <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
              {statusFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setStatusFilter('all')}
                  className="min-h-[44px] px-4 py-2 rounded-[14px] bg-[#F6F7FB] hover:bg-[#E9ECF2] text-[#24324A] text-sm font-semibold transition-colors"
                >
                  Show all tasks
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  openAddModal(
                    selectedDay
                      ? WEEK_DAYS.find((d) => d.key === selectedDay)?.isoDate
                      : undefined
                  )
                }
                className="min-h-[44px] px-4 py-2 rounded-[14px] bg-[#24324A] hover:bg-[#172338] text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add a task</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {displayedTasks.map((task) => {
              const prio = PRIORITY_META[task.priority];
              return (
                <article
                  key={task.id}
                  className={`rounded-[22px] bg-white border p-4 sm:p-5 transition-colors flex flex-col justify-between gap-3 ${
                    task.completed
                      ? 'border-[#EFF2F7] bg-[#FAFBFD]'
                      : 'border-[#E9ECF2] shadow-[0_3px_14px_rgba(36,50,74,0.03)]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleTask(task.id)}
                      aria-pressed={task.completed}
                      aria-label={`${task.completed ? 'Mark incomplete' : 'Mark complete'}: ${task.subject} ${task.title}`}
                      className={`mt-0.5 w-6 h-6 rounded-[8px] border flex items-center justify-center shrink-0 transition-colors ${
                        task.completed
                          ? 'bg-[#4D9B79] border-[#4D9B79] text-white'
                          : 'border-[#C5CEDE] bg-white hover:border-[#8578E8]'
                      }`}
                    >
                      {task.completed && <Check className="w-3.5 h-3.5 stroke-[2.75]" />}
                    </button>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#5E687B] truncate">
                        {task.subject}
                      </p>
                      <h3
                        className={`text-[16px] font-bold mt-0.5 leading-snug ${
                          task.completed
                            ? 'line-through text-[#6E788B]'
                            : 'text-[#172338]'
                        }`}
                      >
                        {task.title}
                      </h3>

                      {/* Clean unboxed metadata row with non-color-only priority icon */}
                      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                        <span className="inline-flex items-center gap-1 text-[#3D475C] font-semibold">
                          <Clock className="w-3.5 h-3.5 text-[#5E687B]" aria-hidden="true" />
                          <span>{formatDueLabel(task)}</span>
                        </span>
                        <span className="text-[#CBD3E1]" aria-hidden="true">
                          ·
                        </span>
                        <span className={`inline-flex items-center gap-1 font-semibold ${prio.colorClass}`}>
                          <Flag className="w-3 h-3" aria-hidden="true" />
                          <span>{prio.label}</span>
                        </span>
                        <span className="text-[#CBD3E1]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#5E687B] font-medium">
                          {task.completed ? 'Completed' : 'Upcoming'}
                        </span>
                      </div>

                      {task.notes && (
                        <p className="text-[13px] text-[#5E687B] mt-2 leading-relaxed">
                          {task.notes}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-1 pt-2 border-t border-[#EFF2F7]">
                    <button
                      type="button"
                      onClick={() => openEditModal(task)}
                      aria-label={`Edit ${task.title}`}
                      className="min-h-[40px] px-3 py-1.5 rounded-[12px] text-xs font-semibold text-[#525D72] hover:text-[#172338] hover:bg-[#F6F7FB] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteTask(task)}
                      aria-label={`Delete ${task.title}`}
                      className="min-h-[40px] px-3 py-1.5 rounded-[12px] text-xs font-semibold text-[#8F4A2F] hover:bg-[#FBF8F3] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Add / Edit Task Modal Sheet */}
      <ModalSheet
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingTask ? 'Edit task' : 'Add a deadline or task'}
        subtitle="Keep your week realistic by noting due times and priorities."
        footer={
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCE1EC] bg-white hover:bg-[#F6F7FB] text-sm font-semibold text-[#253047] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="planner-task-form"
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#24324A] hover:bg-[#172338] text-white text-sm font-semibold transition-colors"
            >
              {editingTask ? 'Save changes' : 'Save task'}
            </button>
          </div>
        }
      >
        <form id="planner-task-form" onSubmit={handleSubmitForm} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="task-title-input"
              className="block text-sm font-semibold text-[#253047] mb-1.5"
            >
              Task title
            </label>
            <input
              id="task-title-input"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (formErrors.title) setFormErrors((prev) => ({ ...prev, title: undefined }));
              }}
              placeholder="e.g., Lab 4 report"
              aria-invalid={Boolean(formErrors.title)}
              className={`w-full min-h-[46px] px-3.5 rounded-xl border text-sm text-[#253047] bg-white placeholder:text-[#9AA2B1] ${
                formErrors.title ? 'border-[#C97B5A]' : 'border-[#DCE1EC]'
              }`}
            />
            {formErrors.title && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#9C5237] flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{formErrors.title}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="task-subject-input"
              className="block text-sm font-semibold text-[#253047] mb-1.5"
            >
              Subject
            </label>
            <input
              id="task-subject-input"
              type="text"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                if (formErrors.subject)
                  setFormErrors((prev) => ({ ...prev, subject: undefined }));
              }}
              placeholder="e.g., Database Systems"
              aria-invalid={Boolean(formErrors.subject)}
              className={`w-full min-h-[46px] px-3.5 rounded-xl border text-sm text-[#253047] bg-white placeholder:text-[#9AA2B1] ${
                formErrors.subject ? 'border-[#C97B5A]' : 'border-[#DCE1EC]'
              }`}
            />
            {formErrors.subject && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#9C5237] flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{formErrors.subject}</span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="task-date-input"
                className="block text-sm font-semibold text-[#253047] mb-1.5"
              >
                Due date
              </label>
              <input
                id="task-date-input"
                type="date"
                value={dueDate}
                onChange={(e) => {
                  setDueDate(e.target.value);
                  if (formErrors.dueDate)
                    setFormErrors((prev) => ({ ...prev, dueDate: undefined }));
                }}
                aria-invalid={Boolean(formErrors.dueDate)}
                className={`w-full min-h-[46px] px-3.5 rounded-xl border text-sm text-[#253047] bg-white tabular-nums ${
                  formErrors.dueDate ? 'border-[#C97B5A]' : 'border-[#DCE1EC]'
                }`}
              />
              {formErrors.dueDate && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#9C5237] flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{formErrors.dueDate}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="task-time-input"
                className="block text-sm font-semibold text-[#253047] mb-1.5"
              >
                Due time
              </label>
              <input
                id="task-time-input"
                type="text"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                placeholder="e.g., 5:00 PM"
                className="w-full min-h-[46px] px-3.5 rounded-xl border border-[#DCE1EC] text-sm text-[#253047] bg-white placeholder:text-[#9AA2B1]"
              />
            </div>
          </div>

          <div>
            <span className="block text-sm font-semibold text-[#253047] mb-1.5">Priority</span>
            <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Task priority">
              {(['low', 'medium', 'high'] as TaskPriority[]).map((level) => {
                const selected = priority === level;
                return (
                  <button
                    key={level}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setPriority(level)}
                    className={`min-h-[44px] rounded-xl text-sm font-semibold capitalize border transition-colors ${
                      selected
                        ? 'bg-[#24324A] text-white border-[#24324A]'
                        : 'bg-[#FAFBFD] text-[#4A5568] border-[#DCE1EC] hover:bg-[#F1F3F9]'
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="task-notes-input"
              className="block text-sm font-semibold text-[#253047] mb-1.5"
            >
              Notes <span className="font-normal text-[#7B8496]">(optional)</span>
            </label>
            <textarea
              id="task-notes-input"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Key chapters, rubric reminders, or teammates..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE1EC] text-sm text-[#253047] bg-white placeholder:text-[#9AA2B1] resize-none"
            />
          </div>
        </form>
      </ModalSheet>

      {/* Delete Confirmation Modal */}
      <ModalSheet
        open={Boolean(confirmDeleteTask)}
        onClose={() => setConfirmDeleteTask(null)}
        title="Remove this task?"
        subtitle={
          confirmDeleteTask
            ? `${confirmDeleteTask.subject} — ${confirmDeleteTask.title}`
            : undefined
        }
        maxWidthClass="max-w-md"
        footer={
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setConfirmDeleteTask(null)}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCE1EC] bg-white hover:bg-[#F6F7FB] text-sm font-semibold text-[#253047]"
            >
              Keep task
            </button>
            <button
              type="button"
              onClick={() => {
                if (confirmDeleteTask) {
                  onDeleteTask(confirmDeleteTask.id);
                  setConfirmDeleteTask(null);
                }
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#9C5237] hover:bg-[#824129] text-white text-sm font-semibold"
            >
              Delete task
            </button>
          </div>
        }
      >
        <p className="text-sm text-[#5A657A] leading-relaxed">
          This will remove the deadline from your planner and update your workload estimate.
        </p>
      </ModalSheet>
    </div>
  );
}

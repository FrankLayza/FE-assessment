'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bookmark,
  BookOpenText,
  CheckCircle2,
  GraduationCap,
  RefreshCw,
  Sparkles,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { useClasses } from '@/hooks/useClasses';
import { useStudents } from '@/hooks/useStudents';

const cardColorThemes = [
  {
    bg: 'bg-[#2463EB]',
    tagBg: 'bg-black/25',
    text: 'text-white',
    category: 'Design & Arts',
  },
  {
    bg: 'bg-[#FF5733]',
    tagBg: 'bg-black/25',
    text: 'text-white',
    category: 'Business & Science',
  },
  {
    bg: 'bg-[#16171B]',
    tagBg: 'bg-white/15',
    text: 'text-white',
    category: 'Languages & Humanities',
  },
];

const avatarColors = [
  'from-pink-500 to-rose-500',
  'from-amber-400 to-orange-500',
  'from-blue-500 to-indigo-600',
  'from-emerald-400 to-teal-600',
  'from-purple-500 to-indigo-500',
];

function DashboardSkeleton() {
  return (
    <div className="space-y-8" aria-label="Loading dashboard">
      <div className="flex justify-between items-center">
        <Skeleton className="h-10 w-48 rounded-xl" />
        <Skeleton className="h-9 w-64 rounded-full" />
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <Skeleton className="h-64 rounded-3xl" />
        <Skeleton className="h-64 rounded-3xl" />
        <Skeleton className="h-64 rounded-3xl" />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Skeleton className="h-80 rounded-3xl lg:col-span-2" />
        <Skeleton className="h-80 rounded-3xl" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const classesQuery = useClasses();
  const studentsQuery = useStudents();

  if (classesQuery.isLoading || studentsQuery.isLoading) {
    return <DashboardSkeleton />;
  }

  if (classesQuery.isError || studentsQuery.isError) {
    return (
      <section className="flex min-h-[55vh] items-center justify-center">
        <div className="max-w-md text-center rounded-3xl bg-white p-8 shadow-sm border border-slate-200 dark:bg-slate-900 dark:border-slate-800">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#FF5733]/10 text-[#FF5733]">
            <RefreshCw className="size-6" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Unable to load the dashboard</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            The school overview could not be retrieved. Check that the mock API is running and try again.
          </p>
          <Button
            className="mt-6 rounded-2xl bg-[#FF5733] hover:bg-[#e64a27] text-white"
            onClick={() => {
              void Promise.all([
                classesQuery.refetch(),
                studentsQuery.refetch(),
              ]);
            }}
          >
            <RefreshCw className="mr-2 size-4" />
            Retry dashboard
          </Button>
        </div>
      </section>
    );
  }

  const classes = classesQuery.data ?? [];
  const studentsResponse = studentsQuery.data;
  const students = studentsResponse?.data ?? [];
  const totalStudents = studentsResponse?.total ?? students.length;
  const activeStudents = students.filter(
    (student) => student.status === 'active'
  ).length;

  const filteredClasses = classes.filter((item) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'ss1') return item.name.toLowerCase().startsWith('ss1');
    if (selectedFilter === 'ss2') return item.name.toLowerCase().startsWith('ss2');
    if (selectedFilter === 'ss3') return item.name.toLowerCase().startsWith('ss3');
    return true;
  });

  const recentStudents = students.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Top Title & Filter Pills */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            My classes & courses
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Overview of active school sessions and student enrollments.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: 'All courses' },
            { id: 'ss1', label: 'SS1 Grade' },
            { id: 'ss2', label: 'SS2 Grade' },
            { id: 'ss3', label: 'SS3 Grade' },
          ].map((pill) => {
            const active = selectedFilter === pill.id;
            return (
              <button
                key={pill.id}
                onClick={() => setSelectedFilter(pill.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[#2463EB] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top 3 Vibrant Class Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredClasses.slice(0, 3).map((cls, index) => {
          const theme = cardColorThemes[index % cardColorThemes.length];
          const capacity = 10;
          const enrolledCount = cls.studentIds.length;
          const progressPercent = Math.min(Math.round((enrolledCount / capacity) * 100), 100);

          return (
            <div
              key={cls.id}
              className={`${theme.bg} ${theme.text} relative flex flex-col justify-between rounded-3xl p-6 shadow-xl transition-transform hover:-translate-y-1`}
            >
              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between">
                  <span className={`inline-block rounded-full ${theme.tagBg} px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm`}>
                    {theme.category}
                  </span>
                  <Bookmark className="size-5 opacity-80" />
                </div>

                <h3 className="mt-5 text-xl font-bold leading-tight">
                  {cls.name} Class Portal
                </h3>
                <p className="mt-1 text-xs opacity-80">
                  Class ID: {cls.id}
                </p>
              </div>

              {/* Progress & Stats */}
              <div className="mt-6 space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium opacity-90 mb-1.5">
                    <span>Enrollment Capacity</span>
                    <span>{enrolledCount}/{capacity} students</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-white transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Footer: Avatars + Neon Continue Button */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center -space-x-2">
                    {cls.studentIds.slice(0, 3).map((stuId, idx) => (
                      <div
                        key={stuId}
                        className={`flex size-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-tr ${avatarColors[idx % avatarColors.length]} text-[10px] font-bold text-white shadow-sm`}
                      >
                        {stuId.replace('STU-', '')}
                      </div>
                    ))}
                    <span className="flex size-8 items-center justify-center rounded-full border-2 border-white bg-white/30 text-[10px] font-bold text-white backdrop-blur-sm">
                      +{enrolledCount}
                    </span>
                  </div>

                  <Link
                    href={`/classes/${cls.id}`}
                    className="rounded-xl bg-[#C8F929] px-5 py-2.5 text-xs font-bold text-slate-950 shadow-md transition-all hover:bg-[#b8ea20] hover:scale-105"
                  >
                    Continue
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Split Section: Next Lessons (Roster) & Neon Spotlight */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left 2/3: Recent Enrolled Students Roster */}
        <div className="lg:col-span-2 rounded-3xl bg-white p-6 shadow-sm border border-slate-200/80 dark:bg-slate-900 dark:border-slate-800">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                My next lessons & student roster
              </h2>
              <p className="text-xs text-slate-500">
                Active students registered in current curriculum
              </p>
            </div>
            <Link
              href="/classes"
              className="text-xs font-bold text-[#FF5733] hover:underline flex items-center gap-1"
            >
              View all classes <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {recentStudents.map((student, idx) => (
              <div
                key={student.id}
                className="flex items-center justify-between py-3.5 px-2 transition-colors hover:bg-slate-50 rounded-2xl dark:hover:bg-slate-800/50"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr ${avatarColors[idx % avatarColors.length]} text-xs font-bold text-white shadow-sm`}
                  >
                    {student.firstName[0]}{student.lastName[0]}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      {student.firstName} {student.lastName}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {student.id} • {student.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline-block text-xs font-medium text-slate-500 capitalize">
                    {student.gender}
                  </span>
                  <Badge
                    variant={student.status === 'active' ? 'default' : 'secondary'}
                    className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${
                      student.status === 'active'
                        ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {student.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1/3: Neon Chartreuse Spotlight Card */}
        <div className="flex flex-col justify-between rounded-3xl bg-[#C8F929] p-7 text-slate-950 shadow-lg shadow-[#C8F929]/20">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-800">
              New course matching your interests
            </p>
            <span className="mt-3 inline-block rounded-full bg-black px-3.5 py-1 text-xs font-bold text-white">
              Administration
            </span>

            <h3 className="mt-4 text-2xl font-black leading-tight text-slate-950">
              Advanced Student Management for School Portals
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-800 font-medium">
              Monitor active student counts ({activeStudents} of {totalStudents} active), manage enrollments, and track progress across all academic classes.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            <div>
              <p className="text-[11px] font-bold text-slate-800 mb-2">
                They are already enrolled
              </p>
              <div className="flex items-center -space-x-2">
                {students.slice(0, 4).map((s, i) => (
                  <div
                    key={s.id}
                    className={`flex size-8 items-center justify-center rounded-full border-2 border-[#C8F929] bg-gradient-to-tr ${avatarColors[i % avatarColors.length]} text-[10px] font-bold text-white shadow-sm`}
                  >
                    {s.firstName[0]}
                  </div>
                ))}
                <span className="flex size-8 items-center justify-center rounded-full border-2 border-[#C8F929] bg-black text-[10px] font-bold text-white">
                  +{totalStudents}
                </span>
              </div>
            </div>

            <Link
              href="/classes"
              className="flex w-full items-center justify-center rounded-2xl bg-[#FF5733] py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-[#FF5733]/30 transition-all hover:bg-[#e64a27] hover:scale-[1.02]"
            >
              Explore all classes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}


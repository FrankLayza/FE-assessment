'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bookmark,
  RefreshCw,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useClasses } from '@/hooks/useClasses';
import { useStudents } from '@/hooks/useStudents';
import type { Student } from '@/types/api';

const classThemes = [
  { background: '#3262DF', track: 'rgba(255,255,255,0.20)' },
  { background: '#FF573B', track: 'rgba(255,255,255,0.20)' },
  { background: '#171719', track: 'rgba(255,255,255,0.16)' },
];

function getInitials(student: Student) {
  return `${student.firstName[0]}${student.lastName[0]}`;
}

function DashboardSkeleton() {
  return (
    <div className="space-y-4" aria-label="Loading dashboard">
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-9 w-44 rounded-lg" />
        <Skeleton className="h-8 w-72 rounded-full" />
      </div>
      <div className="grid gap-3 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-[210px] rounded-[24px]" />
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-[2fr_1fr]">
        <Skeleton className="h-[355px] rounded-[24px]" />
        <Skeleton className="h-[355px] rounded-[24px]" />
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
        <div className="max-w-sm rounded-[24px] bg-[#F0F2F4] p-7 text-center">
          <span className="mx-auto flex size-11 items-center justify-center rounded-[14px] bg-[#FF573B]/10 text-[#FF573B]">
            <RefreshCw className="size-5" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-semibold text-[#171719]">
            Unable to load the dashboard
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#667085]">
            The school data could not be retrieved. Try the request again.
          </p>
          <Button
            className="mt-5 rounded-[14px] bg-[#FF573B] text-white hover:bg-[#ED4B31]"
            onClick={() => {
              void Promise.all([classesQuery.refetch(), studentsQuery.refetch()]);
            }}
          >
            <RefreshCw data-icon="inline-start" />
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
  const activeStudents = students.filter((student) => student.status === 'active').length;
  const studentById = new Map(students.map((student) => [student.id, student]));

  const filteredClasses = classes.filter((schoolClass) => {
    if (selectedFilter === 'all') return true;
    return schoolClass.name.toLowerCase().startsWith(selectedFilter);
  });

  const featuredClasses = filteredClasses.slice(0, 3);
  const recentStudents = students.slice(0, 5);

  return (
    <div className="space-y-3.5">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[28px] font-semibold leading-tight text-[#171719]">
            School dashboard
          </h1>
          <p className="mt-1 text-xs text-[#667085]">
            Classes, enrollment, and recent student records.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" aria-label="Filter classes by grade">
          {[
            { id: 'all', label: 'All classes' },
            { id: 'ss1', label: 'SS1' },
            { id: 'ss2', label: 'SS2' },
            { id: 'ss3', label: 'SS3' },
          ].map((filter) => {
            const isActive = selectedFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setSelectedFilter(filter.id)}
                className={
                  isActive
                    ? 'h-8 rounded-full bg-[#3262DF] px-3.5 text-xs font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-[#3262DF]/40 active:scale-[0.97]'
                    : 'h-8 rounded-full border border-[#3262DF] bg-white px-3.5 text-xs font-medium text-[#2251C6] outline-none transition-colors duration-150 hover:bg-[#3262DF]/5 focus-visible:ring-2 focus-visible:ring-[#3262DF]/40 active:scale-[0.97]'
                }
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      {featuredClasses.length === 0 ? (
        <div className="rounded-[24px] bg-[#F0F2F4] px-6 py-12 text-center">
          <h2 className="font-medium text-[#171719]">No classes match this grade</h2>
          <button
            type="button"
            className="mt-2 text-sm font-medium text-[#3262DF]"
            onClick={() => setSelectedFilter('all')}
          >
            Show all classes
          </button>
        </div>
      ) : (
        <section className="grid gap-3 md:grid-cols-2 lg:grid-cols-3" aria-label="Featured classes">
          {featuredClasses.map((schoolClass, index) => {
            const theme = classThemes[index % classThemes.length];
            const classStudents = schoolClass.studentIds
              .map((studentId) => studentById.get(studentId))
              .filter((student): student is Student => Boolean(student));
            const activeCount = classStudents.filter(
              (student) => student.status === 'active'
            ).length;
            const activePercent = classStudents.length
              ? Math.round((activeCount / classStudents.length) * 100)
              : 0;
            const hiddenCount = Math.max(classStudents.length - 3, 0);

            return (
              <article
                key={schoolClass.id}
                className="flex min-h-[210px] flex-col justify-between rounded-[24px] p-[18px] text-white"
                style={{ backgroundColor: theme.background }}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-[9px] bg-black/30 px-2.5 py-1 text-[11px] font-medium">
                      {schoolClass.id}
                    </span>
                    <Bookmark className="size-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-xl font-medium leading-[1.15]">
                    {schoolClass.name} class
                  </h2>
                </div>

                <div className="mt-5">
                  <div className="flex justify-between text-[11px]">
                    <span>Active students</span>
                    <span className="tabular-nums">
                      {activeCount}/{classStudents.length}
                    </span>
                  </div>
                  <div
                    className="mt-1.5 h-1.5 overflow-hidden rounded-full"
                    style={{ backgroundColor: theme.track }}
                  >
                    <div
                      className="h-full rounded-full bg-white"
                      style={{ width: `${activePercent}%` }}
                    />
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <div className="flex -space-x-2">
                      {classStudents.slice(0, 3).map((student) => (
                        <span
                          key={student.id}
                          title={`${student.firstName} ${student.lastName}`}
                          className="flex size-8 items-center justify-center rounded-full border-2 border-white bg-[#F0F2F4] text-[10px] font-semibold text-[#171719]"
                        >
                          {getInitials(student)}
                        </span>
                      ))}
                      {hiddenCount > 0 && (
                        <span className="flex size-8 items-center justify-center rounded-full border-2 border-white bg-white text-[10px] font-semibold text-[#171719]">
                          +{hiddenCount}
                        </span>
                      )}
                    </div>
                    <Link
                      href={`/classes/${schoolClass.id}`}
                      className="inline-flex h-9 items-center rounded-[11px] bg-[#BDF22E] px-4 text-xs font-semibold text-[#171719] outline-none transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-white/70 active:scale-[0.97]"
                    >
                      View class
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      <section className="grid gap-3 lg:grid-cols-[2fr_1fr]">
        <div className="min-h-[330px] overflow-hidden rounded-[24px] bg-[#F0F2F4] px-[18px] py-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-medium text-[#171719]">Recent students</h2>
              <p className="mt-0.5 text-[11px] text-[#667085]">Latest records in the school directory</p>
            </div>
            <Link
              href="/classes"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#FF573B] outline-none focus-visible:ring-2 focus-visible:ring-[#FF573B]/30"
            >
              View classes
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-3">
            <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(100px,0.8fr)_70px] gap-3 px-1 pb-2 text-[10px] text-[#667085]">
              <span>Student</span>
              <span>Class</span>
              <span>Status</span>
            </div>
            {recentStudents.map((student) => {
              const studentClass = classes.find((schoolClass) =>
                schoolClass.studentIds.includes(student.id)
              );

              return (
                <Link
                  key={student.id}
                  href={`/students/${student.id}`}
                  className="grid min-h-[52px] grid-cols-[minmax(0,1.5fr)_minmax(100px,0.8fr)_70px] items-center gap-3 border-t border-black/10 px-1 outline-none transition-colors duration-150 hover:bg-white/50 focus-visible:bg-white/70"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-[#171719]">
                      {student.firstName} {student.lastName}
                    </span>
                    <span className="block truncate text-[10px] text-[#667085]">
                      {student.id}
                    </span>
                  </span>
                  <span className="truncate text-xs text-[#40444D]">
                    {studentClass?.name ?? 'Not assigned'}
                  </span>
                  <span
                    className={
                      student.status === 'active'
                        ? 'text-xs font-medium capitalize text-emerald-700'
                        : 'text-xs font-medium capitalize text-[#667085]'
                    }
                  >
                    {student.status}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <aside className="flex min-h-[330px] flex-col justify-between rounded-[24px] bg-[#BDF22E] p-5 text-[#171719]">
          <div>
            <p className="text-xs font-medium">School overview</p>
            <span className="mt-5 inline-flex rounded-[9px] bg-[#171719] px-2.5 py-1 text-[11px] font-medium text-white">
              Enrollment
            </span>
            <h2 className="mt-3 text-[26px] font-medium leading-[1.12]">
              {activeStudents} active students across {classes.length} classes
            </h2>
            <p className="mt-4 text-xs leading-5 text-[#34382B]">
              {totalStudents} student records are available for class enrollment and administration.
            </p>
          </div>

          <div className="mt-7">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-full bg-white text-[#171719]">
                <Users className="size-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-lg font-semibold tabular-nums">{totalStudents}</span>
                <span className="block text-[10px]">total students</span>
              </span>
            </div>
            <Link
              href="/classes"
              className="mt-5 flex h-11 w-full items-center justify-center rounded-[13px] bg-[#FF573B] text-sm font-medium text-white outline-none transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-[#171719]/40 active:scale-[0.98]"
            >
              Manage classes
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}

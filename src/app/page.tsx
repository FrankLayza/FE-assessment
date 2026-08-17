'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BookOpenText,
  CheckCircle2,
  GraduationCap,
  RefreshCw,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useClasses } from '@/hooks/useClasses';
import { useStudents } from '@/hooks/useStudents';

const metricIcons = {
  students: Users,
  classes: BookOpenText,
  active: CheckCircle2,
};

function DashboardSkeleton() {
  return (
    <div className="space-y-8" aria-label="Loading dashboard">
      <div className="space-y-3">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-full max-w-md" />
      </div>
      <Skeleton className="h-36 rounded-xl" />
      <div className="space-y-3">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-52 rounded-xl" />
      </div>
    </div>
  );
}

type MetricCardProps = {
  label: string;
  value: number;
  description: string;
  icon: keyof typeof metricIcons;
};

function MetricCard({ label, value, description, icon }: MetricCardProps) {
  const Icon = metricIcons[icon];

  return (
    <div className="flex min-w-0 gap-4 px-5 py-5 sm:px-6">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-[18px]" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight">
          {value.toLocaleString()}
        </p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const classesQuery = useClasses();
  const studentsQuery = useStudents();

  if (classesQuery.isLoading || studentsQuery.isLoading) {
    return <DashboardSkeleton />;
  }

  if (classesQuery.isError || studentsQuery.isError) {
    return (
      <section className="flex min-h-[55vh] items-center justify-center">
        <div className="max-w-md text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <RefreshCw className="size-5" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-semibold">Unable to load the dashboard</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            The school overview could not be retrieved. Check that the mock API is running and try again.
          </p>
          <Button
            className="mt-5"
            onClick={() => {
              void Promise.all([
                classesQuery.refetch(),
                studentsQuery.refetch(),
              ]);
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
  const activeStudents = students.filter(
    (student) => student.status === 'active'
  ).length;
  const activeRate = totalStudents
    ? Math.round((activeStudents / totalStudents) * 100)
    : 0;

  return (
    <div className="mx-auto w-full max-w-[1320px] space-y-10">
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end">
        <div>
          <p className="text-sm font-medium text-primary">School administration</p>
          <h1 className="mt-2 max-w-2xl text-3xl font-semibold text-balance tracking-tight sm:text-4xl">
            Keep enrollment clear and current.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            Review the school at a glance, then open a class to manage its student records.
          </p>
        </div>
        <div className="rounded-xl bg-primary px-5 py-4 text-primary-foreground">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-primary-foreground/75">Active enrollment</p>
              <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight">
                {activeRate}%
              </p>
            </div>
            <CheckCircle2 className="mt-1 size-5 text-primary-foreground/70" aria-hidden="true" />
          </div>
          <p className="mt-3 text-xs leading-5 text-primary-foreground/70">
            {activeStudents.toLocaleString()} of {totalStudents.toLocaleString()} student records are active.
          </p>
        </div>
      </section>

      <section aria-labelledby="school-metrics-heading">
        <h2 id="school-metrics-heading" className="sr-only">
          School metrics
        </h2>
        <div className="grid overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10 sm:grid-cols-3 sm:divide-x">
          <MetricCard
            label="Total students"
            value={totalStudents}
            description="Records across the school"
            icon="students"
          />
          <MetricCard
            label="Total classes"
            value={classes.length}
            description="Available for enrollment"
            icon="classes"
          />
          <MetricCard
            label="Active students"
            value={activeStudents}
            description="Currently active records"
            icon="active"
          />
        </div>
      </section>

      <section aria-labelledby="available-classes-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="available-classes-heading" className="text-xl font-semibold tracking-tight">
              Available classes
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Select a class to view enrollment and student records.
            </p>
          </div>
          {classes.length > 0 && (
            <Link
              href="/classes"
              className="inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium text-primary outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              View all classes
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {classes.length === 0 ? (
          <div className="rounded-xl border border-dashed px-6 py-12 text-center">
            <GraduationCap className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
            <h3 className="mt-4 font-medium">No classes available</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Classes will appear here when they are added to the school.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
            <ul className="divide-y" aria-label="Available classes">
              {classes.map((schoolClass) => (
                <li key={schoolClass.id}>
                  <Link
                    href={`/classes/${schoolClass.id}`}
                    className="group grid min-h-20 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50 sm:px-5"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                      <GraduationCap className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium">
                        {schoolClass.name}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">
                        {schoolClass.id}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-4">
                      <span className="text-right">
                        <span className="block text-sm font-medium tabular-nums">
                          {schoolClass.studentIds.length}
                        </span>
                        <span className="hidden text-xs text-muted-foreground sm:block">
                          enrolled
                        </span>
                      </span>
                      <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}

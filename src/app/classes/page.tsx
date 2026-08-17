'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BookOpenText,
  GraduationCap,
  RefreshCw,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useClasses } from '@/hooks/useClasses';

function ClassesPageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-330 space-y-8" aria-label="Loading classes">
      <div className="space-y-3">
        <Skeleton className="h-9 w-48" />
        <Skeleton className="h-5 w-full max-w-lg" />
      </div>
      <Skeleton className="h-24 rounded-xl" />
      <div className="overflow-hidden rounded-xl ring-1 ring-foreground/10">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="flex min-h-24 items-center gap-4 border-b bg-card px-5 last:border-b-0"
          >
            <Skeleton className="size-11 shrink-0 rounded-lg" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-3 w-16" />
            </div>
            <Skeleton className="h-8 w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ClassesPage() {
  const classesQuery = useClasses();

  if (classesQuery.isLoading) {
    return <ClassesPageSkeleton />;
  }

  if (classesQuery.isError) {
    return (
      <section className="flex min-h-[55vh] items-center justify-center">
        <div className="max-w-md text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <RefreshCw className="size-5" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-semibold">Unable to load classes</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            The class directory could not be retrieved. Try the request again.
          </p>
          <Button
            className="mt-5"
            disabled={classesQuery.isFetching}
            onClick={() => void classesQuery.refetch()}
          >
            <RefreshCw
              data-icon="inline-start"
              className={classesQuery.isFetching ? 'animate-spin' : undefined}
            />
            {classesQuery.isFetching ? 'Retrying' : 'Retry classes'}
          </Button>
        </div>
      </section>
    );
  }

  const classes = classesQuery.data ?? [];
  const totalEnrollments = classes.reduce(
    (total, schoolClass) => total + schoolClass.studentIds.length,
    0
  );

  return (
    <div className="mx-auto w-full max-w-330 space-y-8">
      <section>
        <p className="text-sm font-medium text-primary">Class directory</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Available classes
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          Select a class to review enrollment, search its students, or update the class list.
        </p>
      </section>

      <section
        aria-label="Class summary"
        className="grid overflow-hidden rounded-xl bg-primary text-primary-foreground sm:grid-cols-2"
      >
        <div className="flex items-center gap-4 px-5 py-5 sm:px-6">
          <span className="flex size-10 items-center justify-center rounded-lg bg-primary-foreground/10">
            <BookOpenText className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm text-primary-foreground/70">Total classes</p>
            <p className="mt-0.5 text-2xl font-semibold tabular-nums">
              {classes.length.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 border-primary-foreground/15 px-5 py-5 sm:border-l sm:px-6">
          <span className="flex size-10 items-center justify-center rounded-lg bg-primary-foreground/10">
            <Users className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm text-primary-foreground/70">Class enrollments</p>
            <p className="mt-0.5 text-2xl font-semibold tabular-nums">
              {totalEnrollments.toLocaleString()}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="class-list-heading">
        <div className="mb-4">
          <h2 id="class-list-heading" className="text-lg font-semibold tracking-tight">
            Choose a class
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Each class opens its current student roster.
          </p>
        </div>

        {classes.length === 0 ? (
          <div className="rounded-xl border border-dashed px-6 py-14 text-center">
            <GraduationCap className="mx-auto size-9 text-muted-foreground" aria-hidden="true" />
            <h2 className="mt-4 font-medium">No classes available</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Classes will appear here after they are added to the school.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
            <ul aria-label="Classes">
              {classes.map((schoolClass) => (
                <li key={schoolClass.id} className="border-b last:border-b-0">
                  <Link
                    href={`/classes/${schoolClass.id}`}
                    className="group grid min-h-24 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 outline-none transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-muted/60 focus-visible:bg-muted focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50 active:scale-[0.99] sm:px-6"
                  >
                    <span className="flex size-11 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                      <GraduationCap className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-base font-semibold">
                        {schoolClass.name}
                      </span>
                      <span className="mt-1 block text-sm text-muted-foreground">
                        Class ID: {schoolClass.id}
                      </span>
                    </span>
                    <span className="flex items-center gap-4">
                      <span className="text-right">
                        <span className="block text-base font-semibold tabular-nums">
                          {schoolClass.studentIds.length}
                        </span>
                        <span className="hidden text-xs text-muted-foreground sm:block">
                          enrolled
                        </span>
                      </span>
                      <span className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-[transform,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:text-foreground">
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </span>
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

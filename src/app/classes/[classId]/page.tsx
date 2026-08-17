'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ClassErrorState } from '@/components/classes/ClassErrorState';
import { ClassOverview } from '@/components/classes/ClassOverview';
import { StudentRoster } from '@/components/classes/StudentRoster';
import { Skeleton } from '@/components/ui/skeleton';
import { useClass } from '@/hooks/useClasses';
import { useClassStudents } from '@/hooks/useClassStudents';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { isApiNotFound } from '@/lib/api-errors';

function ClassDetailsSkeleton() {
  return (
    <div
      className="mx-auto w-full max-w-330 space-y-8"
      aria-label="Loading class details"
    >
      <Skeleton className="h-8 w-32" />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <Skeleton className="h-36 rounded-xl" />
        <Skeleton className="h-36 rounded-xl" />
      </div>
      <div className="space-y-3">
        <Skeleton className="h-7 w-40" />
        <Skeleton className="h-72 rounded-xl" />
      </div>
    </div>
  );
}

export default function ClassDetailsPage() {
  const params = useParams<{ classId: string }>();
  const classId = params.classId;
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search.trim(), 300);
  const classQuery = useClass(classId);
  const studentsQuery = useClassStudents(classId, debouncedSearch);

  if (classQuery.isLoading || studentsQuery.isLoading) {
    return <ClassDetailsSkeleton />;
  }

  const classNotFound =
    (classQuery.isError && isApiNotFound(classQuery.error)) ||
    (studentsQuery.isError && isApiNotFound(studentsQuery.error));

  if (classNotFound) {
    return <ClassErrorState kind="not-found" classId={classId} />;
  }

  if (classQuery.isError || studentsQuery.isError) {
    const retrying = classQuery.isFetching || studentsQuery.isFetching;

    return (
      <ClassErrorState
        kind={classQuery.isError ? 'class' : 'roster'}
        retrying={retrying}
        onRetry={() => {
          if (classQuery.isError) {
            void classQuery.refetch();
          }

          if (studentsQuery.isError) {
            void studentsQuery.refetch();
          }
        }}
      />
    );
  }

  const schoolClass = classQuery.data;

  if (!schoolClass) {
    return <ClassErrorState kind="not-found" classId={classId} />;
  }

  return (
    <div className="mx-auto w-full max-w-330 space-y-8">
      <Link
        href="/classes"
        className="inline-flex h-8 items-center gap-2 rounded-lg px-2 text-sm font-medium text-muted-foreground outline-none transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98]"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        All classes
      </Link>

      <ClassOverview schoolClass={schoolClass} />

      <StudentRoster
        schoolClass={schoolClass}
        students={studentsQuery.data?.data ?? []}
        search={search}
        debouncedSearch={debouncedSearch}
        total={studentsQuery.data?.total ?? 0}
        isFetching={studentsQuery.isFetching}
        onSearchChange={setSearch}
        onClearSearch={() => setSearch('')}
      />
    </div>
  );
}

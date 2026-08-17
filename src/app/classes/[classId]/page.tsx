'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  LoaderCircle,
  RefreshCw,
  Search,
  Users,
  X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EnrollStudentDialog } from '@/components/classes/EnrollStudentDialog';
import { RemoveStudentDialog } from '@/components/classes/RemoveStudentDialog';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useClass } from '@/hooks/useClasses';
import { useClassStudents } from '@/hooks/useClassStudents';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { isApiNotFound } from '@/lib/api-errors';
import type { Student } from '@/types/api';

function calculateAge(dateOfBirth: string) {
  const birthDate = new Date(dateOfBirth);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const birthdayHasPassed =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() >= birthDate.getDate());

  if (!birthdayHasPassed) {
    age -= 1;
  }

  return age;
}

function formatGender(gender: Student['gender']) {
  return gender.charAt(0).toUpperCase() + gender.slice(1);
}

function StatusBadge({ status }: { status: Student['status'] }) {
  const isActive = status === 'active';

  return (
    <Badge
      variant="outline"
      className={
        isActive
          ? 'border-emerald-700/20 bg-emerald-600/10 text-emerald-800'
          : 'border-foreground/10 bg-muted text-muted-foreground'
      }
    >
      {isActive ? 'Active' : 'Inactive'}
    </Badge>
  );
}

function ClassDetailsSkeleton() {
  return (
    <div className="mx-auto w-full max-w-330 space-y-8" aria-label="Loading class details">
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

function MobileStudentRow({
  classId,
  student,
}: {
  classId: string;
  student: Student;
}) {
  return (
    <li className="border-b p-4 last:border-b-0">
      <Link
        href={`/students/${student.id}`}
        className="group block rounded-lg outline-none transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99]"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate font-semibold">
              {student.firstName} {student.lastName}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{student.id}</p>
          </div>
          <StatusBadge status={student.status} />
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-muted-foreground">Gender</dt>
            <dd className="mt-1 font-medium">{formatGender(student.gender)}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Age</dt>
            <dd className="mt-1 font-medium tabular-nums">
              {calculateAge(student.dateOfBirth)} years
            </dd>
          </div>
        </dl>
        <span className="mt-4 flex items-center justify-end gap-2 text-sm font-medium text-primary">
          View student
          <ArrowRight
            className="size-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </Link>
      <div className="mt-2 flex justify-end border-t pt-2">
        <RemoveStudentDialog classId={classId} student={student} />
      </div>
    </li>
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
    return (
      <section className="flex min-h-[55vh] items-center justify-center">
        <div className="max-w-md text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <GraduationCap className="size-5" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-semibold">Class not found</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            No class with the ID {classId} exists in the school directory.
          </p>
          <Button
            nativeButton={false}
            className="mt-5"
            variant="outline"
            render={<Link href="/classes" />}
          >
            Return to classes
          </Button>
        </div>
      </section>
    );
  }

  if (classQuery.isError || studentsQuery.isError) {
    const retrying = classQuery.isFetching || studentsQuery.isFetching;
    const classFailed = classQuery.isError;

    return (
      <section
        className="flex min-h-[55vh] items-center justify-center"
        aria-live="polite"
      >
        <div className="max-w-md text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <RefreshCw className="size-5" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-semibold">
            {classFailed ? 'Unable to load this class' : 'Unable to load the student roster'}
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            The request did not complete successfully. Check your connection and try again.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Button
              disabled={retrying}
              onClick={() => {
                const failedRequests: Promise<unknown>[] = [];

                if (classQuery.isError) {
                  failedRequests.push(classQuery.refetch());
                }

                if (studentsQuery.isError) {
                  failedRequests.push(studentsQuery.refetch());
                }

                void Promise.all(failedRequests);
              }}
            >
              <RefreshCw
                data-icon="inline-start"
                className={retrying ? 'animate-spin' : undefined}
              />
              {retrying ? 'Retrying' : 'Try again'}
            </Button>
            <Button
              nativeButton={false}
              variant="outline"
              render={<Link href="/classes" />}
            >
              Return to classes
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const schoolClass = classQuery.data;
  const students = studentsQuery.data?.data ?? [];

  if (!schoolClass) {
    return (
      <section className="flex min-h-[55vh] items-center justify-center">
        <div className="max-w-md text-center">
          <GraduationCap className="mx-auto size-10 text-muted-foreground" aria-hidden="true" />
          <h1 className="mt-4 text-xl font-semibold">Class not available</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            This class could not be found in the school directory.
          </p>
          <Button
            nativeButton={false}
            className="mt-5"
            variant="outline"
            render={<Link href="/classes" />}
          >
            Return to classes
          </Button>
        </div>
      </section>
    );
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

      <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="rounded-xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
          <div className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
              <GraduationCap className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-primary">Class overview</p>
              <h1 className="mt-2 truncate text-3xl font-semibold tracking-tight sm:text-4xl">
                {schoolClass.name}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Class ID: {schoolClass.id}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl bg-primary p-5 text-primary-foreground sm:p-6">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-foreground/10">
            <Users className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm text-primary-foreground/70">Enrolled students</p>
            <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight">
              {schoolClass.studentIds.length}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="student-roster-heading">
        <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="student-roster-heading" className="text-xl font-semibold tracking-tight">
              Student roster
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Select a student to open their complete record.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-start lg:w-auto">
            <EnrollStudentDialog
              classId={schoolClass.id}
              enrolledStudentIds={schoolClass.studentIds}
            />
            <div className="w-full lg:w-sm">
              <label htmlFor="student-search" className="sr-only">
                Search students by name or student ID
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="student-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search name or student ID"
                  className="h-10 w-full pr-10 pl-9"
                  autoComplete="off"
                />
                <span className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center">
                  {studentsQuery.isFetching ? (
                    <LoaderCircle
                      className="size-4 animate-spin text-muted-foreground"
                      aria-label="Searching students"
                    />
                  ) : search ? (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      className="flex size-7 items-center justify-center rounded-md text-muted-foreground outline-none transition-[transform,color,background-color] duration-150 hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-[0.94]"
                      aria-label="Clear student search"
                      title="Clear search"
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </span>
              </div>
              <p
                className="mt-2 min-h-5 text-xs text-muted-foreground"
                aria-live="polite"
              >
                {studentsQuery.isFetching
                  ? 'Searching...'
                  : debouncedSearch
                  ? `${studentsQuery.data?.total ?? 0} ${
                      studentsQuery.data?.total === 1 ? 'student' : 'students'
                    } found`
                  : ''}
              </p>
            </div>
          </div>
        </div>

        {students.length === 0 ? (
          <div className="rounded-xl border border-dashed px-6 py-14 text-center">
            {debouncedSearch ? (
              <Search className="mx-auto size-9 text-muted-foreground" aria-hidden="true" />
            ) : (
              <Users className="mx-auto size-9 text-muted-foreground" aria-hidden="true" />
            )}
            <h3 className="mt-4 font-medium">
              {debouncedSearch ? 'No matching students' : 'No students enrolled'}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {debouncedSearch
                ? `No student in this class matches "${debouncedSearch}".`
                : 'Enrolled students will appear in this class roster.'}
            </p>
            {debouncedSearch && (
              <Button className="mt-5" variant="outline" onClick={() => setSearch('')}>
                Clear search
              </Button>
            )}
          </div>
        ) : (
          <>
            <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10 md:hidden">
              <ul aria-label="Enrolled students">
                {students.map((student) => (
                  <MobileStudentRow
                    key={student.id}
                    classId={schoolClass.id}
                    student={student}
                  />
                ))}
              </ul>
            </div>

            <div className="hidden overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10 md:block">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="h-12 px-5 text-muted-foreground">Student</TableHead>
                    <TableHead className="h-12 text-muted-foreground">Gender</TableHead>
                    <TableHead className="h-12 text-muted-foreground">Age</TableHead>
                    <TableHead className="h-12 text-muted-foreground">Status</TableHead>
                    <TableHead className="h-12 px-5 text-right">
                      <span className="sr-only">Open student</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student) => (
                    <TableRow key={student.id} className="group h-16">
                      <TableCell className="px-5">
                        <Link
                          href={`/students/${student.id}`}
                          className="rounded-sm font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                        >
                          {student.firstName} {student.lastName}
                        </Link>
                        <p className="mt-1 text-xs text-muted-foreground">{student.id}</p>
                      </TableCell>
                      <TableCell>{formatGender(student.gender)}</TableCell>
                      <TableCell className="tabular-nums">
                        {calculateAge(student.dateOfBirth)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={student.status} />
                      </TableCell>
                      <TableCell className="px-5 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/students/${student.id}`}
                            aria-label={`View ${student.firstName} ${student.lastName}`}
                            className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground outline-none transition-[transform,color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.96]"
                          >
                            <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                          <RemoveStudentDialog
                            classId={schoolClass.id}
                            student={student}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

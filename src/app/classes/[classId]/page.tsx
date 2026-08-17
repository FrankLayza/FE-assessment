'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  RefreshCw,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
    <div className="mx-auto w-full max-w-[1320px] space-y-8" aria-label="Loading class details">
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

function MobileStudentRow({ student }: { student: Student }) {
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
    </li>
  );
}

export default function ClassDetailsPage() {
  const params = useParams<{ classId: string }>();
  const classId = params.classId;
  const classQuery = useClass(classId);
  const studentsQuery = useClassStudents(classId);

  if (classQuery.isLoading || studentsQuery.isLoading) {
    return <ClassDetailsSkeleton />;
  }

  if (classQuery.isError || studentsQuery.isError) {
    return (
      <section className="flex min-h-[55vh] items-center justify-center">
        <div className="max-w-md text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <RefreshCw className="size-5" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-semibold">Unable to load this class</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            The class or its student roster could not be retrieved. Try the request again.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Button
              disabled={classQuery.isFetching || studentsQuery.isFetching}
              onClick={() => {
                void Promise.all([classQuery.refetch(), studentsQuery.refetch()]);
              }}
            >
              <RefreshCw
                data-icon="inline-start"
                className={
                  classQuery.isFetching || studentsQuery.isFetching
                    ? 'animate-spin'
                    : undefined
                }
              />
              {classQuery.isFetching || studentsQuery.isFetching
                ? 'Retrying'
                : 'Retry class'}
            </Button>
            <Button variant="outline" render={<Link href="/classes" />}>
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
          <Button className="mt-5" variant="outline" render={<Link href="/classes" />}>
            Return to classes
          </Button>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1320px] space-y-8">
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
              {studentsQuery.data?.total ?? students.length}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="student-roster-heading">
        <div className="mb-4">
          <h2 id="student-roster-heading" className="text-xl font-semibold tracking-tight">
            Student roster
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Select a student to open their complete record.
          </p>
        </div>

        {students.length === 0 ? (
          <div className="rounded-xl border border-dashed px-6 py-14 text-center">
            <Users className="mx-auto size-9 text-muted-foreground" aria-hidden="true" />
            <h3 className="mt-4 font-medium">No students enrolled</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Enrolled students will appear in this class roster.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10 md:hidden">
              <ul aria-label="Enrolled students">
                {students.map((student) => (
                  <MobileStudentRow key={student.id} student={student} />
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
                        <Link
                          href={`/students/${student.id}`}
                          aria-label={`View ${student.firstName} ${student.lastName}`}
                          className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground outline-none transition-[transform,color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.96]"
                        >
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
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

"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import {
  ArrowLeft,
  CalendarDays,
  GraduationCap,
  Mail,
  Phone,
  RefreshCw,
  UserRound,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useClasses } from "@/hooks/useClasses";
import { useStudent } from "@/hooks/useStudents";
import type { Student } from "@/types/api";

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

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function formatGender(gender: Student["gender"]) {
  return gender.charAt(0).toUpperCase() + gender.slice(1);
}

function StudentDetailsSkeleton() {
  return (
    <div className="space-y-4" aria-label="Loading student details">
      <Skeleton className="h-8 w-32 rounded-lg" />
      <div className="grid gap-3 lg:grid-cols-[0.85fr_1.15fr]">
        <Skeleton className="min-h-[360px] rounded-[24px]" />
        <Skeleton className="min-h-[360px] rounded-[24px]" />
      </div>
      <Skeleton className="h-28 rounded-[24px]" />
    </div>
  );
}

type DetailItemProps = {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

function DetailItem({ label, value, icon: Icon }: DetailItemProps) {
  return (
    <div className="flex min-w-0 gap-3 py-4">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-white text-[#3262DF]">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <dt className="text-[11px] text-[#667085]">{label}</dt>
        <dd className="mt-1 break-words text-sm font-medium text-[#171719]">
          {value}
        </dd>
      </div>
    </div>
  );
}

export default function StudentDetailsPage() {
  const params = useParams<{ studentId: string }>();
  const studentId = params.studentId;
  const studentQuery = useStudent(studentId);
  const classesQuery = useClasses();

  if (studentQuery.isLoading || classesQuery.isLoading) {
    return <StudentDetailsSkeleton />;
  }

  const studentNotFound =
    studentQuery.isError &&
    axios.isAxiosError(studentQuery.error) &&
    studentQuery.error.response?.status === 404;

  if (studentNotFound) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center">
        <div className="max-w-sm rounded-[24px] bg-[#F0F2F4] p-7 text-center">
          <UserRound
            className="mx-auto size-10 text-[#667085]"
            aria-hidden="true"
          />
          <h1 className="mt-4 text-xl font-semibold text-[#171719]">
            Student not found
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#667085]">
            No student record exists for ID {studentId}.
          </p>
          <Button
            nativeButton={false}
            className="mt-5 rounded-[13px]"
            variant="outline"
            render={<Link href="/classes" />}
          >
            Return to classes
          </Button>
        </div>
      </section>
    );
  }

  if (studentQuery.isError || classesQuery.isError) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center">
        <div className="max-w-sm rounded-[24px] bg-[#F0F2F4] p-7 text-center">
          <span className="mx-auto flex size-11 items-center justify-center rounded-[14px] bg-[#FF573B]/10 text-[#FF573B]">
            <RefreshCw className="size-5" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-semibold text-[#171719]">
            Unable to load this student
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#667085]">
            The student record or class information could not be retrieved.
          </p>
          <Button
            className="mt-5 rounded-[13px] bg-[#FF573B] text-white hover:bg-[#ED4B31]"
            disabled={studentQuery.isFetching || classesQuery.isFetching}
            onClick={() => {
              void Promise.all([
                studentQuery.refetch(),
                classesQuery.refetch(),
              ]);
            }}
          >
            <RefreshCw
              data-icon="inline-start"
              className={
                studentQuery.isFetching || classesQuery.isFetching
                  ? "animate-spin"
                  : undefined
              }
            />
            {studentQuery.isFetching || classesQuery.isFetching
              ? "Retrying"
              : "Retry student"}
          </Button>
        </div>
      </section>
    );
  }

  const student = studentQuery.data;

  if (!student) {
    return null;
  }

  const assignedClass = (classesQuery.data ?? []).find((schoolClass) =>
    schoolClass.studentIds.includes(student.id),
  );
  const fullName = `${student.firstName} ${student.lastName}`;
  const initials = `${student.firstName[0]}${student.lastName[0]}`;

  return (
    <div className="space-y-4">
      <Link
        href={assignedClass ? `/classes/${assignedClass.id}` : "/classes"}
        className="inline-flex h-8 items-center gap-2 rounded-[10px] px-2 text-sm font-medium text-[#667085] outline-none transition-colors duration-150 hover:bg-[#F0F2F4] hover:text-[#171719] focus-visible:ring-2 focus-visible:ring-[#3262DF]/40 active:scale-[0.98]"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {assignedClass ? `Back to ${assignedClass.name}` : "Back to classes"}
      </Link>

      <div className="grid gap-3 lg:grid-cols-[0.85fr_1.15fr]">
        <section className="flex min-h-[360px] flex-col justify-between rounded-[24px] bg-[#3262DF] p-6 text-white sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <span className="flex size-16 items-center justify-center rounded-full border-2 border-white bg-[#F0F2F4] text-lg font-semibold text-[#171719]">
              {initials}
            </span>
            <Badge
              className={
                student.status === "active"
                  ? "bg-[#BDF22E] text-[#171719] hover:bg-[#BDF22E]"
                  : "bg-white/15 text-white hover:bg-white/15"
              }
            >
              {student.status === "active" ? "Active" : "Inactive"}
            </Badge>
          </div>

          <div>
            <p className="text-xs text-white/70">Student profile</p>
            <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">
              {fullName}
            </h1>
            <p className="mt-3 text-sm text-white/75">{student.id}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-white/20 pt-5">
            <div>
              <p className="text-[11px] text-white/65">Age</p>
              <p className="mt-1 text-lg font-semibold tabular-nums">
                {calculateAge(student.dateOfBirth)} years
              </p>
            </div>
            <div>
              <p className="text-[11px] text-white/65">Gender</p>
              <p className="mt-1 text-lg font-semibold">
                {formatGender(student.gender)}
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-[24px] bg-[#F0F2F4] p-6 sm:p-7">
          <div>
            <p className="text-sm font-medium text-[#FF573B]">
              Student information
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-[#171719]">
              Contact and enrollment
            </h2>
          </div>

          <dl className="mt-5 grid divide-y divide-black/10 sm:grid-cols-2 sm:gap-x-6 sm:divide-y-0">
            <DetailItem
              label="Date of birth"
              value={formatDate(student.dateOfBirth)}
              icon={CalendarDays}
            />
            <DetailItem
              label="Email address"
              value={student.email}
              icon={Mail}
            />
            <DetailItem
              label="Phone number"
              value={student.phone}
              icon={Phone}
            />
            <DetailItem
              label="Enrollment date"
              value={formatDate(student.enrollmentDate)}
              icon={GraduationCap}
            />
          </dl>
        </section>
      </div>

      <section className="flex flex-col gap-4 rounded-[24px] bg-[#BDF22E] p-5 text-[#171719] sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-[13px] bg-[#171719] text-white">
            <GraduationCap className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-medium">Assigned class</p>
            <h2 className="mt-1 text-xl font-semibold">
              {assignedClass?.name ?? "Not currently assigned"}
            </h2>
            {assignedClass && (
              <p className="mt-0.5 text-xs text-[#3F472F]">
                {assignedClass.id}
              </p>
            )}
          </div>
        </div>
        {assignedClass && (
          <Link
            href={`/classes/${assignedClass.id}`}
            className="inline-flex h-11 items-center justify-center rounded-[13px] bg-[#FF573B] px-5 text-sm font-medium text-white outline-none transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-[#171719]/40 active:scale-[0.97]"
          >
            View class
          </Link>
        )}
      </section>
    </div>
  );
}

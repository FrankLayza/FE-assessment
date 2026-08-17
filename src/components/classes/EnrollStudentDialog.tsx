'use client';

import { useMemo, useState } from 'react';
import axios from 'axios';
import { CheckCircle2, LoaderCircle, Plus, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useEnrollStudent } from '@/hooks/useClassMutations';
import { useStudents } from '@/hooks/useStudents';
import type { ApiErrorResponse } from '@/types/api';

type EnrollStudentDialogProps = {
  classId: string;
  enrolledStudentIds: string[];
};

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return error.response?.data?.message ?? 'The enrollment request failed.';
  }

  return 'The enrollment request failed.';
}

export function EnrollStudentDialog({
  classId,
  enrolledStudentIds,
}: EnrollStudentDialogProps) {
  const [open, setOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const studentsQuery = useStudents();
  const enrollMutation = useEnrollStudent(classId);

  const availableStudents = useMemo(() => {
    const enrolledIds = new Set(enrolledStudentIds);

    return (studentsQuery.data?.data ?? []).filter(
      (student) => !enrolledIds.has(student.id)
    );
  }, [enrolledStudentIds, studentsQuery.data?.data]);

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);

    if (!nextOpen) {
      setSelectedStudentId('');
      enrollMutation.reset();
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedStudentId) {
      return;
    }

    enrollMutation.mutate(selectedStudentId, {
      onSuccess: () => setSelectedStudentId(''),
    });
  }

  return (
    <>
      <Button
        className="h-10 rounded-[12px] bg-[#FF573B] px-4 text-white hover:bg-[#ED4B31]"
        onClick={() => setOpen(true)}
      >
        <Plus data-icon="inline-start" />
        Enroll student
      </Button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-md rounded-[20px] p-5 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-[#171719]">
              Enroll a student
            </DialogTitle>
            <DialogDescription>
              Select an existing student to add to this class.
            </DialogDescription>
          </DialogHeader>

          {enrollMutation.isSuccess ? (
            <div className="rounded-[14px] bg-[#BDF22E]/35 p-4 text-[#273014]" role="status">
              <div className="flex gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium">Student enrolled</p>
                  <p className="mt-1 text-sm leading-5">
                    The class roster has been updated successfully.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {studentsQuery.isLoading ? (
                <div className="flex min-h-28 items-center justify-center text-sm text-[#667085]">
                  <LoaderCircle className="mr-2 size-4 animate-spin" aria-hidden="true" />
                  Loading students
                </div>
              ) : studentsQuery.isError ? (
                <div className="rounded-[14px] bg-destructive/10 p-4">
                  <p className="text-sm text-destructive">
                    Students could not be loaded for enrollment.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="mt-3"
                    disabled={studentsQuery.isFetching}
                    onClick={() => void studentsQuery.refetch()}
                  >
                    <RefreshCw
                      data-icon="inline-start"
                      className={studentsQuery.isFetching ? 'animate-spin' : undefined}
                    />
                    Retry students
                  </Button>
                </div>
              ) : availableStudents.length === 0 ? (
                <div className="rounded-[14px] bg-[#F0F2F4] p-4 text-sm text-[#667085]">
                  Every existing student is already enrolled in this class.
                </div>
              ) : (
                <div className="space-y-2">
                  <label htmlFor="enrollment-student" className="text-sm font-medium text-[#171719]">
                    Student
                  </label>
                  <select
                    id="enrollment-student"
                    value={selectedStudentId}
                    onChange={(event) => setSelectedStudentId(event.target.value)}
                    disabled={enrollMutation.isPending}
                    className="h-11 w-full rounded-[12px] border border-[#D7DAE0] bg-white px-3 text-sm text-[#171719] outline-none focus:border-[#3262DF] focus:ring-2 focus:ring-[#3262DF]/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <option value="">Select a student</option>
                    {availableStudents.map((student) => (
                      <option key={student.id} value={student.id}>
                        {student.firstName} {student.lastName} ({student.id})
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-[#667085]">
                    Students already enrolled in this class are excluded.
                  </p>
                </div>
              )}

              {enrollMutation.isError && (
                <p
                  className="rounded-[12px] bg-destructive/10 px-3 py-2 text-sm text-destructive"
                  role="alert"
                >
                  {getErrorMessage(enrollMutation.error)}
                </p>
              )}

              <DialogFooter className="-mx-5 -mb-5 sm:-mx-6 sm:-mb-6">
                <Button
                  type="button"
                  variant="outline"
                  disabled={enrollMutation.isPending}
                  onClick={() => handleOpenChange(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-[#FF573B] text-white hover:bg-[#ED4B31]"
                  disabled={
                    !selectedStudentId ||
                    enrollMutation.isPending ||
                    studentsQuery.isError
                  }
                >
                  {enrollMutation.isPending && (
                    <LoaderCircle data-icon="inline-start" className="animate-spin" />
                  )}
                  {enrollMutation.isPending ? 'Enrolling' : 'Enroll student'}
                </Button>
              </DialogFooter>
            </form>
          )}

          {enrollMutation.isSuccess && (
            <DialogFooter className="-mx-5 -mb-5 sm:-mx-6 sm:-mb-6">
              <Button
                className="bg-[#171719] text-white hover:bg-[#29292C]"
                onClick={() => handleOpenChange(false)}
              >
                Done
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

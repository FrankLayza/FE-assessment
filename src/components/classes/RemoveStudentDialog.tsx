'use client';

import { useState } from 'react';
import axios from 'axios';
import { CheckCircle2, LoaderCircle, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useRemoveStudent } from '@/hooks/useClassMutations';
import type { ApiErrorResponse, Student } from '@/types/api';

type RemoveStudentDialogProps = {
  classId: string;
  student: Student;
};

function getErrorMessage(error: unknown) {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return error.response?.data?.message ?? 'The removal request failed.';
  }

  return 'The removal request failed.';
}

export function RemoveStudentDialog({
  classId,
  student,
}: RemoveStudentDialogProps) {
  const [open, setOpen] = useState(false);
  const removeMutation = useRemoveStudent(classId);
  const fullName = `${student.firstName} ${student.lastName}`;

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);

    if (!nextOpen) {
      removeMutation.reset();
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        onClick={() => setOpen(true)}
        aria-label={`Remove ${fullName} from class`}
        title="Remove student"
      >
        <Trash2 className="size-4" aria-hidden="true" />
      </Button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-md rounded-[20px] p-5 sm:p-6">
          <DialogHeader>
            <span className="mb-2 flex size-11 items-center justify-center rounded-[13px] bg-destructive/10 text-destructive">
              <Trash2 className="size-5" aria-hidden="true" />
            </span>
            <DialogTitle className="text-xl font-semibold text-[#171719]">
              Remove student from class?
            </DialogTitle>
            <DialogDescription className="leading-6">
              {fullName} ({student.id}) will be removed from this class. Their student record will remain available.
            </DialogDescription>
          </DialogHeader>

          {removeMutation.isSuccess ? (
            <div className="rounded-[14px] bg-[#BDF22E]/35 p-4 text-[#273014]" role="status">
              <div className="flex gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium">Student removed</p>
                  <p className="mt-1 text-sm leading-5">
                    The class roster and enrollment count have been updated.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              {removeMutation.isError && (
                <p
                  className="rounded-[12px] bg-destructive/10 px-3 py-2 text-sm text-destructive"
                  role="alert"
                >
                  {getErrorMessage(removeMutation.error)}
                </p>
              )}

              <DialogFooter className="-mx-5 -mb-5 sm:-mx-6 sm:-mb-6">
                <Button
                  type="button"
                  variant="outline"
                  disabled={removeMutation.isPending}
                  onClick={() => handleOpenChange(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  disabled={removeMutation.isPending}
                  onClick={() => removeMutation.mutate(student.id)}
                >
                  {removeMutation.isPending && (
                    <LoaderCircle data-icon="inline-start" className="animate-spin" />
                  )}
                  {removeMutation.isPending ? 'Removing' : 'Remove student'}
                </Button>
              </DialogFooter>
            </>
          )}

          {removeMutation.isSuccess && (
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

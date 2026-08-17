import { GraduationCap, Users } from 'lucide-react';
import type { Class } from '@/types/api';

type ClassOverviewProps = {
  schoolClass: Class;
};

export function ClassOverview({ schoolClass }: ClassOverviewProps) {
  return (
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
          <p className="text-sm text-primary-foreground/70">
            Enrolled students
          </p>
          <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight">
            {schoolClass.studentIds.length}
          </p>
        </div>
      </div>
    </section>
  );
}

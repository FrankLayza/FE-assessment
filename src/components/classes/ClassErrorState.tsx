import Link from 'next/link';
import { GraduationCap, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

type ClassErrorStateProps =
  | {
      kind: 'not-found';
      classId: string;
    }
  | {
      kind: 'class' | 'roster';
      retrying: boolean;
      onRetry: () => void;
    };

export function ClassErrorState(props: ClassErrorStateProps) {
  const notFound = props.kind === 'not-found';

  return (
    <section
      className="flex min-h-[55vh] items-center justify-center"
      aria-live={notFound ? undefined : 'polite'}
    >
      <div className="max-w-md text-center">
        <span
          className={`mx-auto flex size-12 items-center justify-center rounded-full ${
            notFound
              ? 'bg-muted text-muted-foreground'
              : 'bg-destructive/10 text-destructive'
          }`}
        >
          {notFound ? (
            <GraduationCap className="size-5" aria-hidden="true" />
          ) : (
            <RefreshCw className="size-5" aria-hidden="true" />
          )}
        </span>

        <h1 className="mt-4 text-xl font-semibold">
          {notFound
            ? 'Class not found'
            : props.kind === 'class'
              ? 'Unable to load this class'
              : 'Unable to load the student roster'}
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {notFound
            ? `No class with the ID ${props.classId} exists in the school directory.`
            : 'The request did not complete successfully. Check your connection and try again.'}
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {!notFound && (
            <Button disabled={props.retrying} onClick={props.onRetry}>
              <RefreshCw
                data-icon="inline-start"
                className={props.retrying ? 'animate-spin' : undefined}
              />
              {props.retrying ? 'Retrying' : 'Try again'}
            </Button>
          )}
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

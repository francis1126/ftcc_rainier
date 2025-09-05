import type { PropsWithChildren } from 'react';

export default function DepartmentLayout({ children }: PropsWithChildren) {
  return (
    <main>
      {children}
    </main>
  );
}



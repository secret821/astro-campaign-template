import type { ComponentType } from 'react';

type Props = {
  modulePath: string;
};

type PageModule = {
  default: ComponentType;
};

const modules = import.meta.glob('/src/activity/*/*/Page.tsx', { eager: true });

const ActivityClient = ({ modulePath }: Props) => {
  const module = modules[modulePath] as PageModule | undefined;
  const Page = module?.default;

  if (!Page) {
    return <div>Page module not found.</div>;
  }

  return <Page />;
};

export default ActivityClient;


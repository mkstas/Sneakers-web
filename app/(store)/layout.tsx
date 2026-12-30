import { TheStoreLayout } from '@/app/layouts/TheStoreLayout';

export default function StoreLayout({ children, modal }: LayoutProps<'/'>) {
  return <TheStoreLayout modal={modal}>{children}</TheStoreLayout>;
}

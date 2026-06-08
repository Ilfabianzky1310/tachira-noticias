import { Metadata } from 'next';
import ProfilePageContent from './ProfilePageContent';

export const metadata: Metadata = {
  title: 'Perfil',
  description: 'Tu perfil en Táchira Noticias. Gestiona tus intereses y noticias guardadas.',
};

export default function ProfilePage() {
  return <ProfilePageContent />;
}

import type { Metadata } from 'next';
import DoorGate from '@/components/DoorGate';
import { PERSON } from '@/lib/data';

export const metadata: Metadata = {
  title: `Enter — ${PERSON.name}`,
  description: 'Open the door to the portfolio.',
};

export default function EnterPage() {
  return <DoorGate />;
}

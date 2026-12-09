import { listLeads, LEAD_STATUSES } from '@/lib/leads';
import LeadsManager from './LeadsManager';

export default async function LeadsPage() {
  const leads = await listLeads();
  return <LeadsManager initialLeads={leads} statuses={LEAD_STATUSES} />;
}

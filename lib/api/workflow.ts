import { WorkflowResponse, WorkflowQueryParams } from '@/lib/types/workflow';
import { buildQueryString } from '@/lib/utils/query';

export async function fetchWorkflow(
  id = 'wf-001',
  params?: WorkflowQueryParams,
): Promise<WorkflowResponse> {
  const query = buildQueryString({
    sourceUrl: params?.sourceUrl,
    mode: params?.mode,
  });

  const response = await fetch(`/api/workflows/${id}${query}`, { cache: 'no-store' });
  return response.json() as Promise<WorkflowResponse>;
}
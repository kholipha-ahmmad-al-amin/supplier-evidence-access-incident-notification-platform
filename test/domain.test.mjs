import { describe, expect, it } from 'vitest';
import { IncidentNotificationService } from '../domain.mjs';

const input = () => ({
  evidenceId: 'evidence-677',
  reporter: 'owner',
  commander: 'security',
  summary: 'unusual export',
});

describe('IncidentNotificationService', () => {
  it('classifies, notifies, acknowledges, and closes an incident', () => {
    const service = new IncidentNotificationService();
    const incident = service.report(input());
    service.classify(incident.id, 'security', 'high');
    service.notify(incident.id, 'security', 'legal');
    service.acknowledge(incident.id, 'legal', 'received');
    expect(service.close(incident.id, 'security', 'resolved').status).toBe('closed');
  });

  it('requires an incident summary', () => {
    expect(() => new IncidentNotificationService().report({ ...input(), summary: '' })).toThrow('summary');
  });

  it('blocks classification by another commander', () => {
    const service = new IncidentNotificationService();
    const incident = service.report(input());
    expect(() => service.classify(incident.id, 'other', 'high')).toThrow('only commander');
  });

  it('rejects unsupported severity', () => {
    const service = new IncidentNotificationService();
    const incident = service.report(input());
    expect(() => service.classify(incident.id, 'security', 'critical')).toThrow('severity');
  });

  it('blocks acknowledgement by unnotified stakeholders', () => {
    const service = new IncidentNotificationService();
    const incident = service.report(input());
    service.classify(incident.id, 'security', 'low');
    service.notify(incident.id, 'security', 'legal');
    expect(() => service.acknowledge(incident.id, 'other', 'no')).toThrow('notified stakeholder');
  });

  it('persists successful mutations', () => {
    let writes = 0;
    const service = new IncidentNotificationService(undefined, () => { writes += 1; });
    service.report(input());
    expect(writes).toBe(1);
  });
});

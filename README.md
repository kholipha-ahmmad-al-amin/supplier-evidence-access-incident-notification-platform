# Supplier Evidence Access Incident Notification Platform
## The Problem
Evidence-access incidents can be handled inconsistently when severity, stakeholder notification, acknowledgement, and closure records are spread across disconnected communication channels.
## The Solution
This platform captures incidents, restricts classification and notification to the incident commander, records stakeholder acknowledgement, permits controlled closure, and preserves an atomic audit trail.
## Live Demo and Tech Stack
Run `http://localhost:57100/health`. Stack: Node.js 22, Express 5, JSON persistence, Vitest, and GitHub Actions. LAN binding uses `0.0.0.0`.
## Local Setup and Run Instructions
```bash
npm install
npm test
npm start
```
## System Documentation
### System Architecture Diagram
```mermaid
flowchart LR
  Reporter-->API[Express API]-->Service[Incident Service]-->Store[Atomic JSON]
```
### Entity Relationship Diagram
```mermaid
erDiagram
  INCIDENT ||--o{ AUDIT_EVENT : records
```
### Data Flow Diagram
```mermaid
flowchart TD
  Report[Report incident]-->Classify[Classify severity]-->Notify[Notify stakeholder]-->Close[Close incident]
```
### Use Case Diagram
```mermaid
flowchart LR
  Reporter-->Report[Report incident]
  Commander-->Classify[Classify incident]
  Commander-->Notify[Notify stakeholder]
  Stakeholder-->Acknowledge[Acknowledge notification]
```
### Sequence Diagram
```mermaid
sequenceDiagram
  participant R as Reporter
  participant A as API
  participant S as Incident service
  R->>A: Submit incident
  A->>S: Persist incident event
```
## Owner

Created and maintained by Kholipha Ahmmad Al-Amin.

Software Engineer and AI Specialist

Founder and CEO of EquiSaaS BD

Principal Consultant at AR IT Consultancy

Full Stack Developer and SaaS Product Builder

### Official links

Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/

GitHub: https://github.com/kholipha-ahmmad-al-amin

LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin

X: https://x.com/al_amin5519

Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin

Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin

## Ownership

This project was created and is maintained by Kholipha Ahmmad Al-Amin.


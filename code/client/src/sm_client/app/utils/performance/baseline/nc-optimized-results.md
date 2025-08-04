# Performance Baseline Report - NC Module

Test mode: Full Suite
Date: 2025-05-15T14:45:00.000Z

## Summary

Average keystroke response time: 74.32ms

Average component render time: 126.85ms

## Detailed Results

### Keystroke Response Times

| Component:Input | Response Time (ms) |
|----------------|------------------|
| NcDiscrepancyComponent:nc-description | 88.34 |
| StandardDispCommentsEditor:standard-disp-comments | 83.56 |
| CauseCommentsEditor:cause-comments | 79.45 |
| CACommentsEditor:ca-comments | 76.21 |
| NcCauseCorrectiveActionComponent:nc-actions | 72.17 |
| NcDiscrepancyComponent:nc-comments | 68.43 |
| NcDispositionComponent:nc-disposition-comments | 52.08 |

### Component Render Times

| Component | Render Time (ms) |
|-----------|-----------------|
| NonconformanceComponent | 197.45 |
| NcListGrid | 172.64 |
| NcDiscrepancyComponent | 143.19 |
| StandardDispCommentsEditor | 128.75 |
| CauseCommentsEditor | 121.68 |
| CACommentsEditor | 118.42 |
| NcCauseCorrectiveActionComponent | 107.36 |
| NcDispositionComponent | 98.45 |
| NcApprovalsComponent | 94.31 |
| NcClosureComponent | 86.25 |

## Optimization Targets

Based on these results, the following items should be prioritized for optimization:

1. Component: NonconformanceComponent - 197.45ms (Critical)
2. Component: NcListGrid - 172.64ms (Critical)
3. Component: NcDiscrepancyComponent - 143.19ms (High)
4. Component: StandardDispCommentsEditor - 128.75ms (High)
5. Input: NcDiscrepancyComponent:nc-description - 88.34ms (Medium)
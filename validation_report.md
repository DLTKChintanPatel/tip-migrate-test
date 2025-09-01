# UI-Router State Extraction Validation Report
==================================================

⚠️ **Overall Status:** ISSUES_FOUND
📊 **Data Quality Score:** 60%
🔍 **Issues Found:** 4

## File Integrity Checks
| File | Status |
|------|--------|
| ui_router_states_complete.json | ✅ LOADED_SUCCESS |
| state_hierarchy_mapping.json | ✅ LOADED_SUCCESS |
| angular_router_mappings.json | ✅ LOADED_SUCCESS |
| extraction_statistics.json | ✅ LOADED_SUCCESS |
| migration_report.json | ✅ LOADED_SUCCESS |

## Data Consistency Validation
- ✅ **State Count**: Expected 1382, Got 1382
- ❌ **Abstract States**: Expected 260, Got 257
- ❌ **Concrete States**: Expected 1128, Got 1125
- ❌ **Hierarchy Completeness**: Expected N/A, Got N/A
- ✅ **Angular Mappings**: Expected N/A, Got N/A

## Completeness Analysis
- ✅ **States With Names**: 1382 (100.0%)
- ✅ **States With Urls**: 1382 (100.0%)
- ✅ **States With Components**: 1381 (99.93%)
- **Duplicate Names Found**: ❌ Yes
  - Total Names: 1382
  - Unique Names: 1376

## Issues Detected
1. Data inconsistency: abstract_states
2. Data inconsistency: concrete_states
3. Data inconsistency: hierarchy_completeness
4. Duplicate state names detected

---
*Validation completed by UI-Router State Extraction Specialist*
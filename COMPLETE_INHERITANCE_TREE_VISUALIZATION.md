# Complete TIP DTO Inheritance Tree Visualization

## Executive Summary

This document provides comprehensive visual representations of ALL inheritance relationships in the TIP DTO codebase, with special focus on loginId property inheritance chains and security implications.

### Key Statistics
- **Total DTO Classes**: 4,196
- **Classes with loginId**: 244
- **Major Inheritance Trees**: 26
- **Maximum Inheritance Depth**: 4+ levels

### Major Inheritance Trees (by size)
1. **BaseDTO**: 2,793 descendants (114 with loginId)
1. **BaseUiLayoutMigrationDTO**: 15 descendants (0 with loginId)
1. **ChBaseDTO** 🔐: 11 descendants (1 with loginId)
1. **DataSegmentTypeCommonDTO**: 7 descendants (0 with loginId)
1. **CaBaseDTO**: 5 descendants (0 with loginId)
1. **BaseSupplierRequestDTO** 🔐: 3 descendants (1 with loginId)
1. **AttachmentRequestDTO**: 2 descendants (2 with loginId)
1. **TCMWORelationChildDTO**: 2 descendants (0 with loginId)
1. **TipqaHostSerialNumberDTO**: 2 descendants (0 with loginId)
1. **BaseReportDTO**: 1 descendants (0 with loginId)
1. **CmVoidDTO**: 1 descendants (0 with loginId)
1. **CustomElementDataDTO**: 1 descendants (0 with loginId)
1. **InspectionCriteriaDTO**: 1 descendants (0 with loginId)
1. **LabelValuePairDTO**: 1 descendants (0 with loginId)
1. **LinkedNcDTO**: 1 descendants (0 with loginId)

## Detailed Inheritance Trees

### BaseDTO Inheritance Tree

**Statistics:**
- Total descendants: 2,793
- LoginId descendants: 114
- Direct children: 1668
- Root has loginId: No

**ASCII Tree Structure:**
```
BaseDTO
├── ProcessAgentEscalationChDTO
├── AcExportClassificationResponseDTO
├── AcExportClassificationSaveResponeDTO
├── ActionItemHistoryResponseDTO
├── CodeMaintenanceDepartmentListResponseDTO
├── CodeMaintenanceSubscriptionIdentifierResponseDTO
├── CodeMaintenanceWorkShiftResponseDTO
├── GtCustTransResDTO
├── GtInventoryRequestDTO
├── SaveCodeMaintenanceDepartmentListResponseDTO
├── SaveCodeMaintenanceSubscriptionIdentResponseDTO
├── SaveCodeMaintenanceWorkShiftResponseDTO
├── SnLogEventSummaryDTO
├── AccessControlModuleResponseDTO
├── AcMenuItemListResponseDTO
├── ActionCodeListResponseDTO
├── ActionItemSaveUpdateResponseDTO
├── AgentInfoListResponseDTO
├── AgentLogDTO
└── AgentLogListResponseDTO
    └── AgentLogUpdateResponseDTO
└── [...1648 more children]
```

### BaseReportDTO Inheritance Tree

**Statistics:**
- Total descendants: 1
- LoginId descendants: 0
- Direct children: 1
- Root has loginId: No

**ASCII Tree Structure:**
```
BaseReportDTO
└── RiCriteriaMultiReqToolListRequestDTO
```

**Mermaid Diagram:**
```mermaid
graph TD
  classDef BaseReportDTOStyle fill:#ffcccc,stroke:#ff0000,stroke-width:2px
  classDef normalStyle fill:#e1f5fe,stroke:#0277bd
  BaseReportDTO["BaseReportDTO"]
  class BaseReportDTO BaseReportDTOStyle
  BaseReportDTO --> RiCriteriaMultiReqToolListRequestDTO
  RiCriteriaMultiReqToolListRequestDTO["RiCriteriaMultiReqToolListRequestDTO"]
  class RiCriteriaMultiReqToolListRequestDTO RiCriteriaMultiReqToolListRequestDTOStyle
```

### Other Significant Inheritance Trees

#### CaBaseDTO
- Descendants: 5 (LoginId: 0)
```
CaBaseDTO
├── CalineCaCoListDTO
├── CalineClsListDTO
├── CalineDListDTO
├── CaProcessRequestDTO
└── CaReverseRequestDTO
```

#### BaseSupplierRequestDTO
- Descendants: 3 (LoginId: 1)
```
BaseSupplierRequestDTO [🔐 loginId]
├── SrCategoryRequestDTO
├── SupplierPartCertificationListDTO
└── SupplierStatusUpdateRequestDTO
```

#### AttachmentRequestDTO
- Descendants: 2 (LoginId: 2)
```
AttachmentRequestDTO
├── AttachmentUpdateRequestDTO [🔐 loginId]
└── DMAttachmentRequestDTO [🔐 loginId]
```

#### TCMWORelationChildDTO
- Descendants: 2 (LoginId: 0)
```
TCMWORelationChildDTO
└── TCMWORelationDTO
    └── TCMWOPatchRequestDTO
```

#### TipqaHostSerialNumberDTO
- Descendants: 2 (LoginId: 0)
```
TipqaHostSerialNumberDTO
├── TipqaInternalRcvrTransactDTO
└── TipqaRcvrTransactDTO
```

#### CmVoidDTO
- Descendants: 1 (LoginId: 0)
```
CmVoidDTO
└── CmVoidRequestDTO
```

#### CustomElementDataDTO
- Descendants: 1 (LoginId: 0)
```
CustomElementDataDTO
└── SnCustomElementDataDTO
```

#### InspectionCriteriaDTO
- Descendants: 1 (LoginId: 0)
```
InspectionCriteriaDTO
└── InspectionSaveCritDTO
```

#### LabelValuePairDTO
- Descendants: 1 (LoginId: 0)
```
LabelValuePairDTO
└── DataSegmentForReportDTO
```

#### LinkedNcDTO
- Descendants: 1 (LoginId: 0)
```
LinkedNcDTO
└── LinkedNcForLotCertLetterReportDTO
```


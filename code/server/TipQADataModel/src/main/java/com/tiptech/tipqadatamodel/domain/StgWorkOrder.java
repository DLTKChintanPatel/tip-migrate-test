// LINT_TAG 9B74EBF9B16742AF0B396227C58588291FAEE0C3A190F53A76CBE72AAAC80F6F
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StgWorkOrder extends StgMasterBase {

    private long workOrderId;
    private String workOrder;
    private String partNumber;
    private Long orderQty;
    private String project;
    private String planner;
    private String partRevision;
    private Long partStdCost;
    private String bomConfigId;
    private String productGroup;
    private String productSubgroup;
    private String fracasIdentifier;
    private Long actualCost;
    private String workSupervisor;
    private String workOrderType;
    private String acctClassCode;
    private String repairNumber;
    private String workOrderStatus;
    private String warehouse;
    private Long totalIncurredCost;
}

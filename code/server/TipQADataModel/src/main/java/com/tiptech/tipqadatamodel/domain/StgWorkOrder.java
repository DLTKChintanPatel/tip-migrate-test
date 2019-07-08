// LINT_TAG 14DBDE94D71C0AEE8D79C42E0EA9303177CBCD9D8D33A06FBF5C9880402D37D5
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

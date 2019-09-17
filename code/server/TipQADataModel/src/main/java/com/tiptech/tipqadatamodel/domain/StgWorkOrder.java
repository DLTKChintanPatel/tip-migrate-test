// LINT_TAG B578C97E47A9F0BFF2A2CC6EB42BCA9EDB04DD18736222D138A367691FA36255
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;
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
    private String contract;
    private Date jobDate;
    private Date schCompleteDate;
    private Date configEffDate;
    private String completionSubinventory;
}

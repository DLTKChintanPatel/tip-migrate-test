// LINT_TAG 4457798DBA1B1A88A7376E85CFBAAA1A1DF8A66CEA3D6FFD13BD2E27F82135D8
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
    private Long projectId;
    private String projectDesc;
    private Long taskId;
    private String taskName;
    private String planningGroup;
}

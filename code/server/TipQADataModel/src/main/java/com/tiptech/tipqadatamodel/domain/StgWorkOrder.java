// LINT_TAG 5C7DC9B75FCC7936F8CF013C0A4EE7DAA8597201F413DCCF8996E92A9E2C707D
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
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
    private BigDecimal orderQty;
    private String project;
    private String planner;
    private String partRevision;
    private BigDecimal partStdCost;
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
    private Long taskId;
    private String planningGroup;
    private String mrpRouteRev;
    private String alternate;

    @Override
    public String toString() {
        return "StgWorkOrder{" + "workOrderId=" + workOrderId + ", workOrder=" + workOrder + ", partNumber=" + partNumber + ", orderQty=" + orderQty + ", project=" + project + ", planner=" + planner + ", partRevision=" + partRevision + ", partStdCost=" + partStdCost + ", bomConfigId=" + bomConfigId + ", productGroup=" + productGroup + ", productSubgroup=" + productSubgroup + ", fracasIdentifier=" + fracasIdentifier + ", actualCost=" + actualCost + ", workSupervisor=" + workSupervisor + ", workOrderType=" + workOrderType + ", acctClassCode=" + acctClassCode + ", repairNumber=" + repairNumber + ", workOrderStatus=" + workOrderStatus + ", warehouse=" + warehouse + ", totalIncurredCost=" + totalIncurredCost + ", contract=" + contract + ", jobDate=" + jobDate + ", schCompleteDate=" + schCompleteDate + ", configEffDate=" + configEffDate + ", completionSubinventory=" + completionSubinventory + ", projectId=" + projectId + ", taskId=" + taskId + ", planningGroup=" + planningGroup + ", mrpRouteRev=" + mrpRouteRev + ", alternate=" + alternate + '}';
    }
    
}

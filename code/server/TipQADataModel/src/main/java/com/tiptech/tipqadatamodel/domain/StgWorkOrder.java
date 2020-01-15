// LINT_TAG CC047377AC915B11D1693E735F45E8D046EAECA1EFC44B24C1EC3A15FFF6EFB2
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
    private Long taskId;
    private String planningGroup;
    private String mrpRouteRev;
    private String alternate;

    @Override
    public String toString() {
        return "StgWorkOrder{" + "workOrderId=" + workOrderId + ", workOrder=" + workOrder + ", partNumber=" + partNumber + ", orderQty=" + orderQty + ", project=" + project + ", planner=" + planner + ", partRevision=" + partRevision + ", partStdCost=" + partStdCost + ", bomConfigId=" + bomConfigId + ", productGroup=" + productGroup + ", productSubgroup=" + productSubgroup + ", fracasIdentifier=" + fracasIdentifier + ", actualCost=" + actualCost + ", workSupervisor=" + workSupervisor + ", workOrderType=" + workOrderType + ", acctClassCode=" + acctClassCode + ", repairNumber=" + repairNumber + ", workOrderStatus=" + workOrderStatus + ", warehouse=" + warehouse + ", totalIncurredCost=" + totalIncurredCost + ", contract=" + contract + ", jobDate=" + jobDate + ", schCompleteDate=" + schCompleteDate + ", configEffDate=" + configEffDate + ", completionSubinventory=" + completionSubinventory + ", projectId=" + projectId + ", taskId=" + taskId + ", planningGroup=" + planningGroup + ", mrpRouteRev=" + mrpRouteRev + ", alternate=" + alternate + '}';
    }
    
}

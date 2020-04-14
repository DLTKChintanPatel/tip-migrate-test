// LINT_TAG 598005E728F2D71BBC130908886FA1488D559BEC9CC76678CFBF42072D1D628B
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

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
    private String lotCode;
    private Long hostWorkOrderPriority;

    public StgWorkOrder() {
    }

    public StgWorkOrder(long workOrderId, String workOrder, String partNumber, BigDecimal orderQty, String project, String planner, String partRevision, BigDecimal partStdCost, String bomConfigId, String productGroup, String productSubgroup, String fracasIdentifier, Long actualCost, String workSupervisor, String workOrderType, String acctClassCode, String repairNumber, String workOrderStatus, String warehouse, Long totalIncurredCost, String contract, Date jobDate, Date schCompleteDate, Date configEffDate, String completionSubinventory, Long projectId, Long taskId, String planningGroup, String mrpRouteRev, String alternate) {
        this.workOrderId = workOrderId;
        this.workOrder = workOrder;
        this.partNumber = partNumber;
        this.orderQty = orderQty;
        this.project = project;
        this.planner = planner;
        this.partRevision = partRevision;
        this.partStdCost = partStdCost;
        this.bomConfigId = bomConfigId;
        this.productGroup = productGroup;
        this.productSubgroup = productSubgroup;
        this.fracasIdentifier = fracasIdentifier;
        this.actualCost = actualCost;
        this.workSupervisor = workSupervisor;
        this.workOrderType = workOrderType;
        this.acctClassCode = acctClassCode;
        this.repairNumber = repairNumber;
        this.workOrderStatus = workOrderStatus;
        this.warehouse = warehouse;
        this.totalIncurredCost = totalIncurredCost;
        this.contract = contract;
        this.jobDate = jobDate;
        this.schCompleteDate = schCompleteDate;
        this.configEffDate = configEffDate;
        this.completionSubinventory = completionSubinventory;
        this.projectId = projectId;
        this.taskId = taskId;
        this.planningGroup = planningGroup;
        this.mrpRouteRev = mrpRouteRev;
        this.alternate = alternate;
    }

    public long getWorkOrderId() {
        return workOrderId;
    }

    public void setWorkOrderId(long workOrderId) {
        this.workOrderId = workOrderId;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public BigDecimal getOrderQty() {
        return orderQty;
    }

    public void setOrderQty(BigDecimal orderQty) {
        this.orderQty = orderQty;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getPlanner() {
        return planner;
    }

    public void setPlanner(String planner) {
        if(planner != null) {
            this.planner = planner.toUpperCase();
        } else {
            this.planner = planner;
        }
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public BigDecimal getPartStdCost() {
        return partStdCost;
    }

    public void setPartStdCost(BigDecimal partStdCost) {
        this.partStdCost = partStdCost;
    }

    public String getBomConfigId() {
        return bomConfigId;
    }

    public void setBomConfigId(String bomConfigId) {
        this.bomConfigId = bomConfigId;
    }

    public String getProductGroup() {
        return productGroup;
    }

    public void setProductGroup(String productGroup) {
        this.productGroup = productGroup;
    }

    public String getProductSubgroup() {
        return productSubgroup;
    }

    public void setProductSubgroup(String productSubgroup) {
        this.productSubgroup = productSubgroup;
    }

    public String getFracasIdentifier() {
        return fracasIdentifier;
    }

    public void setFracasIdentifier(String fracasIdentifier) {
        this.fracasIdentifier = fracasIdentifier;
    }

    public Long getActualCost() {
        return actualCost;
    }

    public void setActualCost(Long actualCost) {
        this.actualCost = actualCost;
    }

    public String getWorkSupervisor() {
        return workSupervisor;
    }

    public void setWorkSupervisor(String workSupervisor) {
        this.workSupervisor = workSupervisor;
    }

    public String getWorkOrderType() {
        return workOrderType;
    }

    public void setWorkOrderType(String workOrderType) {
        this.workOrderType = workOrderType;
    }

    public String getAcctClassCode() {
        return acctClassCode;
    }

    public void setAcctClassCode(String acctClassCode) {
        this.acctClassCode = acctClassCode;
    }

    public String getRepairNumber() {
        return repairNumber;
    }

    public void setRepairNumber(String repairNumber) {
        this.repairNumber = repairNumber;
    }

    public String getWorkOrderStatus() {
        return workOrderStatus;
    }

    public void setWorkOrderStatus(String workOrderStatus) {
        this.workOrderStatus = workOrderStatus;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public Long getTotalIncurredCost() {
        return totalIncurredCost;
    }

    public void setTotalIncurredCost(Long totalIncurredCost) {
        this.totalIncurredCost = totalIncurredCost;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public Date getJobDate() {
        return jobDate;
    }

    public void setJobDate(Date jobDate) {
        this.jobDate = jobDate;
    }

    public Date getSchCompleteDate() {
        return schCompleteDate;
    }

    public void setSchCompleteDate(Date schCompleteDate) {
        this.schCompleteDate = schCompleteDate;
    }

    public Date getConfigEffDate() {
        return configEffDate;
    }

    public void setConfigEffDate(Date configEffDate) {
        this.configEffDate = configEffDate;
    }

    public String getCompletionSubinventory() {
        return completionSubinventory;
    }

    public void setCompletionSubinventory(String completionSubinventory) {
        this.completionSubinventory = completionSubinventory;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public String getPlanningGroup() {
        return planningGroup;
    }

    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }

    public String getMrpRouteRev() {
        return mrpRouteRev;
    }

    public void setMrpRouteRev(String mrpRouteRev) {
        this.mrpRouteRev = mrpRouteRev;
    }

    public String getAlternate() {
        return alternate;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    
    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public Long getHostWorkOrderPriority() {
        return hostWorkOrderPriority;
    }

    public void setHostWorkOrderPriority(Long hostWorkOrderPriority) {
        this.hostWorkOrderPriority = hostWorkOrderPriority;
    }

    @Override
    public String toString() {
        return "StgWorkOrder{" + "workOrderId=" + workOrderId + ", workOrder=" + workOrder + ", partNumber=" + partNumber + ", orderQty=" + orderQty + ", project=" + project + ", planner=" + planner + ", partRevision=" + partRevision + ", partStdCost=" + partStdCost + ", bomConfigId=" + bomConfigId + ", productGroup=" + productGroup + ", productSubgroup=" + productSubgroup + ", fracasIdentifier=" + fracasIdentifier + ", actualCost=" + actualCost + ", workSupervisor=" + workSupervisor + ", workOrderType=" + workOrderType + ", acctClassCode=" + acctClassCode + ", repairNumber=" + repairNumber + ", workOrderStatus=" + workOrderStatus + ", warehouse=" + warehouse + ", totalIncurredCost=" + totalIncurredCost + ", contract=" + contract + ", jobDate=" + jobDate + ", schCompleteDate=" + schCompleteDate + ", configEffDate=" + configEffDate + ", completionSubinventory=" + completionSubinventory + ", projectId=" + projectId + ", taskId=" + taskId + ", planningGroup=" + planningGroup + ", mrpRouteRev=" + mrpRouteRev + ", alternate=" + alternate + ", hostWorkOrderPriority=" + hostWorkOrderPriority +'}';
    }
    
}

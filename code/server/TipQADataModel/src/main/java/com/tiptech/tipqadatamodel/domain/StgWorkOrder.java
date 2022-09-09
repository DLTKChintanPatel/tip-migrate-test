// LINT_TAG 732548B2910325B384EFE9B617112F89E4BF49EEC6A139672AE2940667247FF2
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
    private BigDecimal actualCost;
    private String workSupervisor;
    private String workOrderType;
    private String acctClassCode;
    private String repairNumber;
    private String workOrderStatus;
    private String warehouse;
    private BigDecimal totalIncurredCost;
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
    private long workOrderNoteMtsn;
    private String bldInvtAbbrv;
    private String bldProjAbbvr;
    private String sasyInvtAbbrv;
    private String rmInvtAbbrv;
    private String csInvtAbbrv;

    public StgWorkOrder() {
        super();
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

    public BigDecimal getActualCost() {
        return actualCost;
    }

    public void setActualCost(BigDecimal actualCost) {
        this.actualCost = actualCost;
    }

    public BigDecimal getTotalIncurredCost() {
        return totalIncurredCost;
    }

    public void setTotalIncurredCost(BigDecimal totalIncurredCost) {
        this.totalIncurredCost = totalIncurredCost;
    }

    public long getWorkOrderNoteMtsn() {
        return workOrderNoteMtsn;
    }

    public void setWorkOrderNoteMtsn(long workOrderNoteMtsn) {
        this.workOrderNoteMtsn = workOrderNoteMtsn;
    }

    public String getBldInvtAbbrv() {
        return bldInvtAbbrv;
    }

    public void setBldInvtAbbrv(String bldInvtAbbrv) {
        this.bldInvtAbbrv = bldInvtAbbrv;
    }

    public String getBldProjAbbvr() {
        return bldProjAbbvr;
    }

    public void setBldProjAbbvr(String bldProjAbbvr) {
        this.bldProjAbbvr = bldProjAbbvr;
    }

    public String getSasyInvtAbbrv() {
        return sasyInvtAbbrv;
    }

    public void setSasyInvtAbbrv(String sasyInvtAbbrv) {
        this.sasyInvtAbbrv = sasyInvtAbbrv;
    }

    public String getRmInvtAbbrv() {
        return rmInvtAbbrv;
    }

    public void setRmInvtAbbrv(String rmInvtAbbrv) {
        this.rmInvtAbbrv = rmInvtAbbrv;
    }

    public String getCsInvtAbbrv() {
        return csInvtAbbrv;
    }

    public void setCsInvtAbbrv(String csInvtAbbrv) {
        this.csInvtAbbrv = csInvtAbbrv;
    }
//
//    @Override
//    public String toString() {
//        return "StgWorkOrder{" + "workOrderId=" + workOrderId + ", workOrder=" + workOrder + ", partNumber=" + partNumber + ", orderQty=" + orderQty + ", project=" + project + ", planner=" + planner + ", partRevision=" + partRevision + ", partStdCost=" + partStdCost + ", bomConfigId=" + bomConfigId + ", productGroup=" + productGroup + ", productSubgroup=" + productSubgroup + ", fracasIdentifier=" + fracasIdentifier + ", actualCost=" + actualCost + ", workSupervisor=" + workSupervisor + ", workOrderType=" + workOrderType + ", acctClassCode=" + acctClassCode + ", repairNumber=" + repairNumber + ", workOrderStatus=" + workOrderStatus + ", warehouse=" + warehouse + ", totalIncurredCost=" + totalIncurredCost + ", contract=" + contract + ", jobDate=" + jobDate + ", schCompleteDate=" + schCompleteDate + ", configEffDate=" + configEffDate + ", completionSubinventory=" + completionSubinventory + ", projectId=" + projectId + ", taskId=" + taskId + ", planningGroup=" + planningGroup + ", mrpRouteRev=" + mrpRouteRev + ", alternate=" + alternate + ", hostWorkOrderPriority=" + hostWorkOrderPriority +'}';
//    }


    @Override
    public String toString() {
        return "StgWorkOrder{" +
                "workOrderId=" + workOrderId +
                ", workOrder='" + workOrder + '\'' +
                ", partNumber='" + partNumber + '\'' +
                ", orderQty=" + orderQty +
                ", project='" + project + '\'' +
                ", planner='" + planner + '\'' +
                ", partRevision='" + partRevision + '\'' +
                ", partStdCost=" + partStdCost +
                ", bomConfigId='" + bomConfigId + '\'' +
                ", productGroup='" + productGroup + '\'' +
                ", productSubgroup='" + productSubgroup + '\'' +
                ", fracasIdentifier='" + fracasIdentifier + '\'' +
                ", actualCost=" + actualCost +
                ", workSupervisor='" + workSupervisor + '\'' +
                ", workOrderType='" + workOrderType + '\'' +
                ", acctClassCode='" + acctClassCode + '\'' +
                ", repairNumber='" + repairNumber + '\'' +
                ", workOrderStatus='" + workOrderStatus + '\'' +
                ", warehouse='" + warehouse + '\'' +
                ", totalIncurredCost=" + totalIncurredCost +
                ", contract='" + contract + '\'' +
                ", jobDate=" + jobDate +
                ", schCompleteDate=" + schCompleteDate +
                ", configEffDate=" + configEffDate +
                ", completionSubinventory='" + completionSubinventory + '\'' +
                ", projectId=" + projectId +
                ", taskId=" + taskId +
                ", planningGroup='" + planningGroup + '\'' +
                ", mrpRouteRev='" + mrpRouteRev + '\'' +
                ", alternate='" + alternate + '\'' +
                ", lotCode='" + lotCode + '\'' +
                ", hostWorkOrderPriority=" + hostWorkOrderPriority +
                ", workOrderNoteMtsn=" + workOrderNoteMtsn +
                ", bldInvtAbbrv='" + bldInvtAbbrv + '\'' +
                ", bldProjAbbvr='" + bldProjAbbvr + '\'' +
                ", sasyInvtAbbrv='" + sasyInvtAbbrv + '\'' +
                ", rmInvtAbbrv='" + rmInvtAbbrv + '\'' +
                ", csInvtAbbrv='" + csInvtAbbrv + '\'' +
                '}';
    }
}

// LINT_TAG 4ADBBD76E05F29760386592B028DA53DA98A546CE66A8EF35FA2042078DAD86F
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_WORK_ORDER")
public class StgWorkOrder extends StgMasterBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "WORK_ORDER_ID")
    private long workOrderId;
    @Column(name = "WORK_ORDER", nullable = false, length = 50)
    private String workOrder;
    @Column(name = "PART_NUMBER", length = 50)
    private String partNumber;
    @Column(name = "ORDER_QTY")
    private BigDecimal orderQty;
    @Column(name = "PROJECT", length = 50)
    private String project;
    @Column(name = "PLANNER", length = 12)
    private String planner;
    @Column(name = "PART_REVISION", length = 20)
    private String partRevision;
    @Column(name = "PART_STD_COST")
    private BigDecimal partStdCost;
    @Column(name = "BOM_CONFIG_ID", length = 20)
    private String bomConfigId;
    @Column(name = "PRODUCT_GROUP", length = 16)
    private String productGroup;
    @Column(name = "PRODUCT_SUBGROUP", length = 10)
    private String productSubgroup;
    @Column(name = "FRACAS_IDENTIFIER", length = 15)
    private String fracasIdentifier;
    @Column(name = "ACTUAL_COST")
    private BigDecimal actualCost;
    @Column(name = "WORK_SUPERVISOR", length = 8)
    private String workSupervisor;
    @Column(name = "WORK_ORDER_TYPE", nullable = false, length = 10)
    private String workOrderType;
    @Column(name = "ACCT_CLASS_CODE", length = 20)
    private String acctClassCode;
    @Column(name = "REPAIR_NUMBER", length = 30)
    private String repairNumber;
    @Column(name = "WORK_ORDER_STATUS", nullable = false, length = 3)
    private String workOrderStatus;
    @Column(name = "WAREHOUSE", length = 8)
    private String warehouse;
    @Column(name = "TOTAL_INCURRED_COST")
    private BigDecimal totalIncurredCost;
    @Column(name = "CONTRACT", length = 130)
    private String contract;
    @Column(name = "JOB_DATE", length = 7)
    private Date jobDate;
    @Column(name = "SCH_COMPLETE_DATE", length = 7)
    private Date schCompleteDate;
    @Column(name = "CONFIG_EFF_DATE", length = 7)
    private Date configEffDate;
    @Column(name = "COMPLETION_SUBINVENTORY", length = 10)
    private String completionSubinventory;
    @Column(name = "PROJECT_ID")
    private Long projectId;
    @Column(name = "TASK_ID")
    private Long taskId;
    @Column(name = "PLANNING_GROUP", length = 30)
    private String planningGroup;
    // private String mrpRouteRev;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    @Column(name = "ALTERNATE", length = 60)
    private String alternate;
    @Column(name = "LOT_CODE", length = 80)
    private String lotCode;
    @Column(name = "HOST_WORK_ORDER_PRIORITY")
    private Long hostWorkOrderPriority;
    @Column(name = "WORK_ORDER_NOTE_MTSN", nullable = false)
    private long workOrderNoteMtsn;
    @Column(name = "BLD_INVT_ABBRV", length = 20)
    private String bldInvtAbbrv;
    @Column(name = "BLD_PROJ_ABBRV", length = 6)
    private String bldProjAbbvr;
    @Column(name = "SASY_INVT_ABBRV", length = 20)
    private String sasyInvtAbbrv;
    @Column(name = "RM_INVT_ABBRV", length = 20)
    private String rmInvtAbbrv;
    @Column(name = "CS_INVT_ABBRV", length = 20)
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

    // public String getMrpRouteRev() {
    //     return mrpRouteRev;
    // }

    // public void setMrpRouteRev(String mrpRouteRev) {
    //     this.mrpRouteRev = mrpRouteRev;
    // }

    // TFS-2506375: Renamed from getMrpRouteRev/setMrpRouteRev
    public String getRoutingRevision() {
        return routingRevision;
    }

    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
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

    @Override
    public String toString() {
        // return "StgWorkOrder{" + "workOrderId=" + workOrderId + ", workOrder=" + workOrder + ", partNumber=" + partNumber + ", orderQty=" + orderQty + ", project=" + project + ", planner=" + planner + ", partRevision=" + partRevision + ", partStdCost=" + partStdCost + ", bomConfigId=" + bomConfigId + ", productGroup=" + productGroup + ", productSubgroup=" + productSubgroup + ", fracasIdentifier=" + fracasIdentifier + ", actualCost=" + actualCost + ", workSupervisor=" + workSupervisor + ", workOrderType=" + workOrderType + ", acctClassCode=" + acctClassCode + ", repairNumber=" + repairNumber + ", workOrderStatus=" + workOrderStatus + ", warehouse=" + warehouse + ", totalIncurredCost=" + totalIncurredCost + ", contract=" + contract + ", jobDate=" + jobDate + ", schCompleteDate=" + schCompleteDate + ", configEffDate=" + configEffDate + ", completionSubinventory=" + completionSubinventory + ", projectId=" + projectId + ", taskId=" + taskId + ", planningGroup=" + planningGroup + ", mrpRouteRev=" + mrpRouteRev + ", alternate=" + alternate + ", hostWorkOrderPriority=" + hostWorkOrderPriority +'}';
        return "StgWorkOrder{" + "workOrderId=" + workOrderId + ", workOrder=" + workOrder + ", partNumber=" + partNumber + ", orderQty=" + orderQty + ", project=" + project + ", planner=" + planner + ", partRevision=" + partRevision + ", partStdCost=" + partStdCost + ", bomConfigId=" + bomConfigId + ", productGroup=" + productGroup + ", productSubgroup=" + productSubgroup + ", fracasIdentifier=" + fracasIdentifier + ", actualCost=" + actualCost + ", workSupervisor=" + workSupervisor + ", workOrderType=" + workOrderType + ", acctClassCode=" + acctClassCode + ", repairNumber=" + repairNumber + ", workOrderStatus=" + workOrderStatus + ", warehouse=" + warehouse + ", totalIncurredCost=" + totalIncurredCost + ", contract=" + contract + ", jobDate=" + jobDate + ", schCompleteDate=" + schCompleteDate + ", configEffDate=" + configEffDate + ", completionSubinventory=" + completionSubinventory + ", projectId=" + projectId + ", taskId=" + taskId + ", planningGroup=" + planningGroup + ", routingRevision=" + routingRevision + ", alternate=" + alternate + ", hostWorkOrderPriority=" + hostWorkOrderPriority +'}';  // TFS-2506375: Updated field name
    }
}
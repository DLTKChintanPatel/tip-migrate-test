// LINT_TAG F82BAAFB8A3ABD1F2F50AAAE87C556805124422DCC4938141AEADC15440E3AED
package com.tiptech.tipqadatamodel.domain;

import java.sql.Clob;
import java.util.Date;

public class StgWorkOrder extends StgBase {
    private long stgWorkOrderSn;
    private String workOrder;
    private String businessUnit;
    private String partNumber;
    private Long orderQty;
    private String project;
    private Date jobDate;
    private Date schCompleteDate;
    private String planner;
    private String partRevision;
    private String transType;
    private String rStatus;
    private Long partStdCost;
    private Date configEffDate;
    private String bomConfigId;
    private String productGroup;
    private String productSubgroup;
    private String fracasIdentifier;
    private Long actualCost;
    private String workSupervisor;
    private String workOrderType;
    private String acctClassCode;
    private String repairNumber;
    private Long errorCode;
    private Clob errorMsg;
    private String workOrderStatus;
    private String warehouse;
    private Date hostLastImportDate;
    private Long totalIncurredCost;
    private String hostMrpType;
    private String hostOrganization;

    public StgWorkOrder() {
    }
    
    public StgWorkOrder(long stgWorkOrderSn, String workOrder, String businessUnit, String partNumber, Long orderQty, String project, Date jobDate, Date schCompleteDate, String planner, String partRevision, String transType, String rStatus, Long partStdCost, Date configEffDate, String bomConfigId, String productGroup, String productSubgroup, String fracasIdentifier, Long actualCost, String workSupervisor, String workOrderType, String acctClassCode, String repairNumber, Long errorCode, Clob errorMsg, String workOrderStatus, String warehouse, Date hostLastImportDate, Long totalIncurredCost, String hostMrpType, String hostOrganization) {
        this.stgWorkOrderSn = stgWorkOrderSn;
        this.workOrder = workOrder;
        this.businessUnit = businessUnit;
        this.partNumber = partNumber;
        this.orderQty = orderQty;
        this.project = project;
        this.jobDate = jobDate;
        this.schCompleteDate = schCompleteDate;
        this.planner = planner;
        this.partRevision = partRevision;
        this.transType = transType;
        this.rStatus = rStatus;
        this.partStdCost = partStdCost;
        this.configEffDate = configEffDate;
        this.bomConfigId = bomConfigId;
        this.productGroup = productGroup;
        this.productSubgroup = productSubgroup;
        this.fracasIdentifier = fracasIdentifier;
        this.actualCost = actualCost;
        this.workSupervisor = workSupervisor;
        this.workOrderType = workOrderType;
        this.acctClassCode = acctClassCode;
        this.repairNumber = repairNumber;
        this.errorCode = errorCode;
        this.errorMsg = errorMsg;
        this.workOrderStatus = workOrderStatus;
        this.warehouse = warehouse;
        this.hostLastImportDate = hostLastImportDate;
        this.totalIncurredCost = totalIncurredCost;
        this.hostMrpType = hostMrpType;
        this.hostOrganization = hostOrganization;
    }
    
    public long getStgWorkOrderSn() {
        return stgWorkOrderSn;
    }

    public void setStgWorkOrderSn(long stgWorkOrderSn) {
        this.stgWorkOrderSn = stgWorkOrderSn;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Long getOrderQty() {
        return orderQty;
    }

    public void setOrderQty(Long orderQty) {
        this.orderQty = orderQty;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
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

    public String getPlanner() {
        return planner;
    }

    public void setPlanner(String planner) {
        this.planner = planner;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getTransType() {
        return transType;
    }

    public void setTransType(String transType) {
        this.transType = transType;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public Long getPartStdCost() {
        return partStdCost;
    }

    public void setPartStdCost(Long partStdCost) {
        this.partStdCost = partStdCost;
    }

    public Date getConfigEffDate() {
        return configEffDate;
    }

    public void setConfigEffDate(Date configEffDate) {
        this.configEffDate = configEffDate;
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

    public Long getErrorCode() {
        return errorCode;
    }

    public void setErrorCode(Long errorCode) {
        this.errorCode = errorCode;
    }

    public Clob getErrorMsg() {
        return errorMsg;
    }

    public void setErrorMsg(Clob errorMsg) {
        this.errorMsg = errorMsg;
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

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public Long getTotalIncurredCost() {
        return totalIncurredCost;
    }

    public void setTotalIncurredCost(Long totalIncurredCost) {
        this.totalIncurredCost = totalIncurredCost;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    
}

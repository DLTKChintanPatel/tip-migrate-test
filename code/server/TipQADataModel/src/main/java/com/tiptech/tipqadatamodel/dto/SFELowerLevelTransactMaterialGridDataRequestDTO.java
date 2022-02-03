// LINT_TAG 58EB3D6FEC1621DDDEB54C6DDD64CB71D8C4C00028B40F485EC41982EDA79689

package com.tiptech.tipqadatamodel.dto;


public class SFELowerLevelTransactMaterialGridDataRequestDTO extends BaseRequestDTO {
    private Long projectId;
    private Long taskId;
    private String planningGroup;
    private String warehouse;
    private String partNumber;
    private String hostOrganization;
    private String llComponentBomConfigId;
    private String workOrder;
    private Long transactionId;
    private Long serialNum;
    private String matlAllocProjectValidate;
    private String serialnum;
    private String llCustCode;
    private boolean checkCustomerCode;

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public void setPlanningGroup(String planningGroup) {
        this.planningGroup = planningGroup;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public Long getProjectId() {
        return projectId;
    }

    public Long getTaskId() {
        return taskId;
    }

    public String getPlanningGroup() {
        return planningGroup;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public String getLlComponentBomConfigId() {
        return llComponentBomConfigId;
    }

    public void setLlComponentBomConfigId(String llComponentBomConfigId) {
        this.llComponentBomConfigId = llComponentBomConfigId;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getTransactionId() {
        return transactionId;
    }

    public void setTransactionId(Long transactionId) {
        this.transactionId = transactionId;
    }

    public Long getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(Long serialNum) {
        this.serialNum = serialNum;
    }

    public String getMatlAllocProjectValidate() {
        return matlAllocProjectValidate;
    }

    public void setMatlAllocProjectValidate(String matlAllocProjectValidate) {
        this.matlAllocProjectValidate = matlAllocProjectValidate;
    }

    public String getSerialnum() {
        return serialnum;
    }

    public void setSerialnum(String serialnum) {
        this.serialnum = serialnum;
    }

    public String getLlCustCode() {
        return llCustCode;
    }

    public void setLlCustCode(String llCustCode) {
        this.llCustCode = llCustCode;
    }

    public boolean getCheckCustomerCode() { return checkCustomerCode; };

    public void setCheckCustomerCode(boolean checkCustomerCode) {
        this.checkCustomerCode = checkCustomerCode;
    }

    @Override
    public String toString() {
        return "SFELowerLevelTransactMaterialGridDataRequestDTO{" + "projectId=" + projectId + ", taskId=" + taskId + ", planningGroup=" + planningGroup + ", warehouse=" + warehouse + ", partNumber=" + partNumber + '}';
    }
    
    
}

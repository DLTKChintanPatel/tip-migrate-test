package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.EnumTypes.ASSET_TRANSACTION_TYPE;
import java.util.Date;

public class RecordToolUsageRequestDTO {

    private String toolNum;
    private Long gtUsageSn;
    private Date dateUsed;
    private String module;
    private String loginid;
    private String businessUnit;
    private String masterBusinessUnit;
    private Long moduleSn;
    private String workOrder;
    private String receiverNum;
    private String critCode;
    private String critType;
    private Long critSn;
    private String partNumber;
    private String operation;
    private String whoModified;
    private String locationCode;
    private String factoryCode;
    private String project;
    private String programCode;
    private String workCenter;
    private String contract;
    private String deptNumber;
    private Long stepOrder;
    private Long stepOrderSub;
    private Boolean gtCalibrationInfo;
    private Boolean PMInfo;
    private boolean isMasterUpdated;
    private Boolean requiresRevUpdate;
    private ASSET_TRANSACTION_TYPE transactionType;
    private String requestingEmployee;
    private boolean skipAddingNewToolUsage;
    private long snAssetCustomDataPk;

    public RecordToolUsageRequestDTO() {
        this.requiresRevUpdate = true;
        this.PMInfo = false;
        this.gtCalibrationInfo = false;
    }
    
    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public Long getGtUsageSn() {
        return gtUsageSn;
    }

    public void setGtUsageSn(Long gtUsageSn) {
        this.gtUsageSn = gtUsageSn;
    }

    public Date getDateUsed() {
        return dateUsed;
    }

    public void setDateUsed(Date dateUsed) {
        this.dateUsed = dateUsed;
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public Long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(Long moduleSn) {
        this.moduleSn = moduleSn;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }
    
    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }    

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getDeptNumber() {
        return deptNumber;
    }

    public void setDeptNumber(String deptNumber) {
        this.deptNumber = deptNumber;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public Boolean getGtCalibrationInfo() {
        return gtCalibrationInfo;
    }

    public void setGtCalibrationInfo(Boolean gtCalibrationInfo) {
        this.gtCalibrationInfo = gtCalibrationInfo;
    }

    public Boolean getPMInfo() {
        return PMInfo;
    }

    public void setPMInfo(Boolean PMInfo) {
        this.PMInfo = PMInfo;
    }

    public boolean getIsMasterUpdated() {
        return isMasterUpdated;
    }

    public void setIsMasterUpdated(boolean isMasterUpdated) {
        this.isMasterUpdated = isMasterUpdated;
    }

    public Boolean getRequiresRevUpdate() {
        return requiresRevUpdate;
    }

    public void setRequiresRevUpdate(Boolean requiresRevUpdate) {
        this.requiresRevUpdate = requiresRevUpdate;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }

    public ASSET_TRANSACTION_TYPE getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(ASSET_TRANSACTION_TYPE transactionType) {
        this.transactionType = transactionType;
    }

    public String getRequestingEmployee() {
        return requestingEmployee;
    }

    public void setRequestingEmployee(String requestingEmployee) {
        this.requestingEmployee = requestingEmployee;
    }

    public boolean isSkipAddingNewToolUsage() {
        return skipAddingNewToolUsage;
    }

    public void setSkipAddingNewToolUsage(boolean skipAddingNewToolUsage) {
        this.skipAddingNewToolUsage = skipAddingNewToolUsage;
    }

    public long getSnAssetCustomDataPk() {
        return snAssetCustomDataPk;
    }

    public void setSnAssetCustomDataPk(long snAssetCustomDataPk) {
        this.snAssetCustomDataPk = snAssetCustomDataPk;
    }

    @Override
    public String toString() {
        return "RecordToolUsageRequestDTO{" + "toolNum=" + toolNum + ", gtUsageSn=" + gtUsageSn + ", dateUsed=" + dateUsed + ", module=" + module + ", loginid=" + loginid + ", businessUnit=" + businessUnit + ", masterBusinessUnit=" + masterBusinessUnit + ", moduleSn=" + moduleSn + ", workOrder=" + workOrder + ", receiverNum=" + receiverNum + ", critCode=" + critCode + ", critType=" + critType + ", critSn=" + critSn + ", partNumber=" + partNumber + ", operation=" + operation + ", whoModified=" + whoModified + ", locationCode=" + locationCode + ", factoryCode=" + factoryCode + ", project=" + project + ", programCode=" + programCode + ", workCenter=" + workCenter + ", contract=" + contract + ", deptNumber=" + deptNumber + ", stepOrder=" + stepOrder + ", stepOrderSub=" + stepOrderSub + ", gtCalibrationInfo=" + gtCalibrationInfo + ", PMInfo=" + PMInfo + ", isMasterUpdated=" + isMasterUpdated + ", requiresRevUpdate=" + requiresRevUpdate + ", transactionType=" + transactionType + ", requestingEmployee=" + requestingEmployee + '}';
    }

}

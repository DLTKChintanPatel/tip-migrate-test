package com.tiptech.tipqaweb.dto;

public class TraceableConfigurationSetupResponseDTO extends UserLoginResponseDTO {

    private String lockULConfgCmnt;
    private String lowerConfigDel;
    private String substWorkOrder;
    private String allowChangeNontraceFields;
    private String allowLowerConfigInsert;
    private String allowConfigComplete;
    private String allowDeviceApprConfig;
    private String allowDevhistPriorConfig;
    private String useDevHistRecsOnly; 

    public String getLockULConfgCmnt() {
        return lockULConfgCmnt;
    }

    public void setLockULConfgCmnt(String lockULConfgCmnt) {
        this.lockULConfgCmnt = lockULConfgCmnt;
    }

    public String getLowerConfigDel() {
        return lowerConfigDel;
    }

    public void setLowerConfigDel(String lowerConfigDel) {
        this.lowerConfigDel = lowerConfigDel;
    }

    public String getSubstWorkOrder() {
        return substWorkOrder;
    }

    public void setSubstWorkOrder(String substWorkOrder) {
        this.substWorkOrder = substWorkOrder;
    }

    public String getAllowChangeNontraceFields() {
        return allowChangeNontraceFields;
    }

    public void setAllowChangeNontraceFields(String allowChangeNontraceFields) {
        this.allowChangeNontraceFields = allowChangeNontraceFields;
    }

    public String getAllowLowerConfigInsert() {
        return allowLowerConfigInsert;
    }

    public void setAllowLowerConfigInsert(String allowLowerConfigInsert) {
        this.allowLowerConfigInsert = allowLowerConfigInsert;
    }

    public String getAllowConfigComplete() {
        return allowConfigComplete;
    }

    public void setAllowConfigComplete(String allowConfigComplete) {
        this.allowConfigComplete = allowConfigComplete;
    }

    public String getAllowDeviceApprConfig() {
        return allowDeviceApprConfig;
    }

    public void setAllowDeviceApprConfig(String allowDeviceApprConfig) {
        this.allowDeviceApprConfig = allowDeviceApprConfig;
    }

    public String getAllowDevhistPriorConfig() {
        return allowDevhistPriorConfig;
    }

    public void setAllowDevhistPriorConfig(String allowDevhistPriorConfig) {
        this.allowDevhistPriorConfig = allowDevhistPriorConfig;
    }

    public String getUseDevHistRecsOnly() {
        return useDevHistRecsOnly;
    }

    public void setUseDevHistRecsOnly(String useDevHistRecsOnly) {
        this.useDevHistRecsOnly = useDevHistRecsOnly;
    }
}

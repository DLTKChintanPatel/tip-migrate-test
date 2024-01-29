package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import java.util.List;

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
    private String enableConfigUpdate;
    private String allowConfigUpdate;
    private String allowConfigCreate;
    private String deviceApprSkillLevel; //vk 6/16/2016 id#32839//
    private String allowDupLl; //JPC 8/2/16 ID#32909

    private List<GSkillsToEmp> gSkillsToEmpList;// bk 6/16/2016 id#32839//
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
    
   public String getdeviceApprSkillLevel() {        //bk 6/16/2016 id#32839//
        return deviceApprSkillLevel;
    }

    public void setdeviceApprSkillLevel(String deviceApprSkillLevel) {
        this.deviceApprSkillLevel = deviceApprSkillLevel;
    }
    
     public List<GSkillsToEmp> getgSkillsToEmpList() {
        return gSkillsToEmpList;
    }

    public void setgSkillsToEmpList(List<GSkillsToEmp> gSkillsToEmpList) {
        this.gSkillsToEmpList = gSkillsToEmpList;
    }    
  
    public String getAllowDupLl() {
        return allowDupLl;
    }

    public void setAllowDupLl(String allowDupLl) {
        this.allowDupLl = allowDupLl;
    }

    public String getEnableConfigUpdate() {
        return enableConfigUpdate;
    }

    public void setEnableConfigUpdate(String enableConfigUpdate) {
        this.enableConfigUpdate = enableConfigUpdate;
    }

    public String getAllowConfigUpdate() {
        return allowConfigUpdate;
    }

    public void setAllowConfigUpdate(String allowConfigUpdate) {
        this.allowConfigUpdate = allowConfigUpdate;
    }

    public String getAllowConfigCreate() {
        return allowConfigCreate;
    }

    public void setAllowConfigCreate(String allowConfigCreate) {
        this.allowConfigCreate = allowConfigCreate;
    }
    
 }

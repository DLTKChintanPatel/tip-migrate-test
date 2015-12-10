package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rjw
 */
public class AttachmentRequestDTO {
    private String moduleType;
    private long atSn;
    private String rStatus;
    private String businessUnit;

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public long getAtSn() {
        return atSn;
    }

    public void setAtSn(long atSn) {
        this.atSn = atSn;
    }

    public String getRStatus() {
        return rStatus;
    }

    public void setRstatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}

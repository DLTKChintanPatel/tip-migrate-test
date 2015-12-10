package com.tiptech.tipqadatamodel.dto;
import java.io.Serializable;

/**
 *
 * @author rjw
 */
public class AttachmentListRequestDTO extends BaseDTO implements Serializable {
    private String moduleType;
    private long attachmentGrp;
    private String rstatus;
    private String businessUnit;

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getRstatus() {
        return rstatus;
    }

    public void setRstatus(String rstatus) {
        this.rstatus = rstatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}


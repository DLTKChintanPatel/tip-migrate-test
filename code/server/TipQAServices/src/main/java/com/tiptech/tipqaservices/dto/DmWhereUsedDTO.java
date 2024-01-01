package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmWhereUsed;

public class DmWhereUsedDTO extends DmWhereUsed {
    private long prevAttachGrp;
    private boolean hardDelete;

    public DmWhereUsedDTO() {
    }

    public DmWhereUsedDTO(long attachmentGrp, String moduleType, String businessUnit, String RStatus, boolean hardDelete) {
        this.setAttachmentGrp(attachmentGrp);
        this.setModuleType(moduleType);
        this.setBusinessUnit(businessUnit);
        this.setRStatus(RStatus);
        this.hardDelete = hardDelete;
    }

    public long getPrevAttachGrp() {
        return prevAttachGrp;
    }

    public void setPrevAttachGrp(long prevAttachGrp) {
        this.prevAttachGrp = prevAttachGrp;
    }

    public boolean isHardDelete() {
        return hardDelete;
    }

    public void setHardDelete(boolean hardDelete) {
        this.hardDelete = hardDelete;
    }
}

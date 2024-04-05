package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmWhereUsed;

public class DmWhereUsedDTO extends DmWhereUsed {
    private long prevAttachGrp;
    private String attachmentModule;

    public long getPrevAttachGrp() {
        return prevAttachGrp;
    }

    public void setPrevAttachGrp(long prevAttachGrp) {
        this.prevAttachGrp = prevAttachGrp;
    }

    public String getAttachmentModule() {
        return attachmentModule;
    }

    public void setAttachmentModule(String attachmentModule) {
        this.attachmentModule = attachmentModule;
    }
}

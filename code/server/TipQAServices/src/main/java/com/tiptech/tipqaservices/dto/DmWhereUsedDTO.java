package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmWhereUsed;

public class DmWhereUsedDTO extends DmWhereUsed {
    private long prevAttachGrp;
    private String whereUsedModule;

    public DmWhereUsedDTO() {
    }

    public DmWhereUsedDTO(long attachmentGrp, String moduleType, String businessUnit,
                          String partAssetNum, String attachBarName) {
        this.setAttachmentGrp(attachmentGrp);
        this.setModuleType(moduleType);
        this.setBusinessUnit(businessUnit);
        this.setPartAssetNum(partAssetNum);
        this.setAttachBarName(attachBarName);
    }

    public long getPrevAttachGrp() {
        return prevAttachGrp;
    }

    public void setPrevAttachGrp(long prevAttachGrp) {
        this.prevAttachGrp = prevAttachGrp;
    }

    public String getWhereUsedModule() {
        return whereUsedModule;
    }

    public void setAttachmentModule(String whereUsedModule) {
        this.whereUsedModule = whereUsedModule;
    }
}

// LINT_TAG DE56467EA9C58B77D1D9062BE55ED9026AACFC4F34605BB47AAAC2CBB10A785E
package com.tiptech.tipqadatamodel.domain;

public class CmGrpToAttach extends DomainBase {
    private long cmGrpToAttachPk;
    private long attachmentGrp;
    private long atSn;
    private long atRev;
    private String RStatus;
    private String businessUnit;

    public CmGrpToAttach(long cmGrpToAttachPk, long attachmentGrp, long atSn, long atRev, String RStatus, String businessUnit) {
        this.cmGrpToAttachPk = cmGrpToAttachPk;
        this.attachmentGrp = attachmentGrp;
        this.atSn = atSn;
        this.atRev = atRev;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
    }


    public long getCmGrpToAttachPk() {
        return cmGrpToAttachPk;
    }

    public void setCmGrpToAttachPk(long cmGrpToAttachPk) {
        this.cmGrpToAttachPk = cmGrpToAttachPk;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getAtSn() {
        return atSn;
    }

    public void setAtSn(long atSn) {
        this.atSn = atSn;
    }

    public long getAtRev() {
        return atRev;
    }

    public void setAtRev(long atRev) {
        this.atRev = atRev;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}

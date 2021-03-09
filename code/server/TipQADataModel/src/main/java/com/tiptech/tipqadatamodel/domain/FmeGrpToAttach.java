// LINT_TAG 3F8A85E81E25C0D3DBE482E34C8BFF41DDE0A9C7A1232C41335ABFACED780EDA
package com.tiptech.tipqadatamodel.domain;

public class FmeGrpToAttach extends DomainBase {
    private long fmeGrpToAttachPk;
    private long attachmentGrp;
    private long atSn;
    private long atRev;
    private String RStatus;
    private String businessUnit;

    public FmeGrpToAttach() {
    }

    public FmeGrpToAttach(long fmeGrpToAttachPk, long attachmentGrp, long atSn, long atRev, String RStatus, String businessUnit) {
        this.fmeGrpToAttachPk = fmeGrpToAttachPk;
        this.attachmentGrp = attachmentGrp;
        this.atSn = atSn;
        this.atRev = atRev;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
    }

    public long getFmeGrpToAttachPk() {
        return fmeGrpToAttachPk;
    }

    public void setFmeGrpToAttachPk(long fmeGrpToAttachPk) {
        this.fmeGrpToAttachPk = fmeGrpToAttachPk;
    }

    public long getAttachmentGrp() {
        return this.attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getAtSn() {
        return this.atSn;
    }

    public void setAtSn(long atSn) {
        this.atSn = atSn;
    }

    public long getAtRev() {
        return this.atRev;
    }

    public void setAtRev(long atRev) {
        this.atRev = atRev;
    }

    public String getRStatus() {
        return this.RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
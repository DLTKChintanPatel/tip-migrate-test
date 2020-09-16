// LINT_TAG 9BEDFD1243B7099D5DDCFAAACCE5CFDB5D7EB412C177F148B5BFB6591785179E
package com.tiptech.tipqadatamodel.domain;

public class ApqGrpToAttach extends DomainBase {


    private long apqGrpToAttachPk;
    private long attachmentGrp;
    private long atSn;
    private long atRev;
    private String RStatus;
    private String businessUnit;

    public ApqGrpToAttach() {
    }

    public ApqGrpToAttach(long apqGrpToAttachPk, long attachmentGrp, long atSn, long atRev, String RStatus, String businessUnit) {
        this.apqGrpToAttachPk = apqGrpToAttachPk;
        this.attachmentGrp = attachmentGrp;
        this.atSn = atSn;
        this.atRev = atRev;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
    }

    public long getApqGrpToAttachPk() {
        return apqGrpToAttachPk;
    }

    public void setApqGrpToAttachPk(long apqGrpToAttachPk) {
        this.apqGrpToAttachPk = apqGrpToAttachPk;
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
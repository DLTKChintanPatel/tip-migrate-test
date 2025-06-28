// LINT_TAG 18CB3AFAF5B081C84E731BC8CDE459D169992C934B6114682DB768EB38F8698E
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

public class TcmGrpToAttach extends DomainBase {

    private long attachmentGrp;
    private long atSn;
    private long atRev;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;
    private long tcmGrpToAttachPk;

    public TcmGrpToAttach() {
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

    public long getTcmGrpToAttachPk() {
        return tcmGrpToAttachPk;
    }

    public void setTcmGrpToAttachPk(long tcmGrpToAttachPk) {
        this.tcmGrpToAttachPk = tcmGrpToAttachPk;
    }

}

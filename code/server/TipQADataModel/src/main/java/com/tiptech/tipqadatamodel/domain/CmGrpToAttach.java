// LINT_TAG DE56467EA9C58B77D1D9062BE55ED9026AACFC4F34605BB47AAAC2CBB10A785E
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "CM_GRP_TO_ATTACH")
public class CmGrpToAttach extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CM_GRP_TO_ATTACH_PK")
    private long cmGrpToAttachPk;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @Column(name = "AT_SN", nullable = false)
    private long atSn;
    @Column(name = "AT_REV", nullable = false)
    private long atRev;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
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
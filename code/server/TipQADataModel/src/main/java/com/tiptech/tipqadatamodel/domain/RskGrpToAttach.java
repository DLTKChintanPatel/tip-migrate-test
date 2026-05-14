// LINT_TAG 3F8A85E81E25C0D3DBE482E34C8BFF41DDE0A9C7A1232C41335ABFACED780EDA
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "RSK_GRP_TO_ATTACH")
public class RskGrpToAttach extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "RSK_GRP_TO_ATTACH_PK")
    private long rskGrpToAttachPk;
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

    public RskGrpToAttach() {
    }

    public RskGrpToAttach(long rskGrpToAttachPk, long attachmentGrp, long atSn, long atRev, String RStatus, String businessUnit) {
        this.rskGrpToAttachPk = rskGrpToAttachPk;
        this.attachmentGrp = attachmentGrp;
        this.atSn = atSn;
        this.atRev = atRev;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
    }

    public long getRskGrpToAttachPk() {
        return rskGrpToAttachPk;
    }

    public void setRskGrpToAttachPk(long rskGrpToAttachPk) {
        this.rskGrpToAttachPk = rskGrpToAttachPk;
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
// LINT_TAG 18CB3AFAF5B081C84E731BC8CDE459D169992C934B6114682DB768EB38F8698E
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "TCM_GRP_TO_ATTACH")
public class TcmGrpToAttach extends DomainBase {

    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @Column(name = "AT_SN", nullable = false)
    private long atSn;
    @Column(name = "AT_REV", nullable = false)
    private long atRev;
    @JsonProperty("RStatus")
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TCM_GRP_TO_ATTACH_PK")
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
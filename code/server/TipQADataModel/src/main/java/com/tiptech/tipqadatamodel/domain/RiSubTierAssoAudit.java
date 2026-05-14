// LINT_TAG 1FEF142D29DA9ACAE96B8061AFFF864F752DF9C605FE49A9892E7F697EC02E6

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "RI_SUB_TIER_ASSO_AUDIT")
public class RiSubTierAssoAudit extends DomainBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "RI_SUB_TIER_ASSO_AUDIT_PK")
    private long riSubTierAssoAuditPk;
    @Column(name = "RI_SUB_TIER_ASSOCIATION_PK", nullable = false)
    private long riSubTierAssociationPk;
    @Column(name = "RI_RECORD_PK", nullable = false)
    private long riRecordPk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "SUB_TIER_SUPPLIER_NAME", length = 80)
    private String subTierName;
    @Column(name = "SUB_TIER_SUPPLIER_NUMBER", length = 30)
    private String subTierNumber;
    @Column(name = "REVISED_BY", length = 8)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", length = 7)
    private Date dateRevised;
    @Column(name = "RI_RECORD_REVISION")
    private Long riRecordRevision;
    @Column(name = "R_STATUS", length = 1)
    private String RStatus;

    public RiSubTierAssoAudit() {
    }

    public long getRiSubTierAssoAuditPk() {
        return riSubTierAssoAuditPk;
    }

    public void setRiSubTierAssoAuditPk(long riSubTierAssoAuditPk) {
        this.riSubTierAssoAuditPk = riSubTierAssoAuditPk;
    }

    public long getRiSubTierAssociationPk() {
        return riSubTierAssociationPk;
    }

    public void setRiSubTierAssociationPk(long riSubTierAssociationPk) {
        this.riSubTierAssociationPk = riSubTierAssociationPk;
    }

    public long getRiRecordPk() {
        return riRecordPk;
    }

    public void setRiRecordPk(long riRecordPk) {
        this.riRecordPk = riRecordPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSubTierName() {
        return subTierName;
    }

    public void setSubTierName(String subTierName) {
        this.subTierName = subTierName;
    }

    public String getSubTierNumber() {
        return subTierNumber;
    }

    public void setSubTierNumber(String subTierNumber) {
        this.subTierNumber = subTierNumber;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public Long getRiRecordRevision() {
        return riRecordRevision;
    }

    public void setRiRecordRevision(Long riRecordRevision) {
        this.riRecordRevision = riRecordRevision;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
}
// LINT_TAG 1FEF142D29DA9ACAE96B8061AFFF864F752DF9C605FE49A9892E7F697EC02E6

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;


public class RiSubTierAssoAudit extends DomainBase{
    private long riSubTierAssoAuditPk;
    private long riSubTierAssociationPk;
    private long riRecordPk;
    private String businessUnit;
    private String subTierName;
    private String subTierNumber;
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;
    private Long riRecordRevision;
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

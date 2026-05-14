package com.tiptech.tipqadatamodel.domain;

import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.util.Date;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;


@Embeddable
public class AmAuditToCritHistId implements Serializable {
    @Column(name = "AUDIT_TYPE_CODE", nullable = false, length = 10)
    private String auditTypeCode;
    @Column(name = "CRIT_CODE", nullable = false, length = 20)
    private String critCode;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "DATE_MODIFIED")
    private Date dateModified;

    public AmAuditToCritHistId() {

    }

    public AmAuditToCritHistId(String auditTypeCode, String critCode, String businessUnit, Date dateModified) {
        this.auditTypeCode = auditTypeCode;
        this.critCode = critCode;
        this.businessUnit = businessUnit;
        this.dateModified = dateModified;
    }

    public String getAuditTypeCode() {
        return auditTypeCode;
    }

    public void setAuditTypeCode(String auditTypeCode) {
        this.auditTypeCode = auditTypeCode;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof AmAuditToCritHistId that)) return false;
        return getAuditTypeCode().equals(that.getAuditTypeCode()) && getCritCode().equals(that.getCritCode()) && getBusinessUnit().equals(that.getBusinessUnit()) && getDateModified().equals(that.getDateModified());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getAuditTypeCode(), getCritCode(), getBusinessUnit(), getDateModified());
    }

}
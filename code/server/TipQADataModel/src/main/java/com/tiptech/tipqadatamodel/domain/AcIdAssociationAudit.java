// LINT_TAG E5D10F365469E1FF989D657C4B5F696752436D3295A8C1EDF816C5442C7C66D2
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
@Table(name = "AC_ID_ASSOCIATION_AUDIT")
public class AcIdAssociationAudit extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "AC_ID_ASSOCIATION_AUDIT_PK")
    private long acIdAssociationAuditPk;
    @Column(name = "LOGINID", nullable = false, length = 8)
    private String loginid;
    @Column(name = "ASSOCIATION", nullable = false, length = 12)
    private String association;
    @Column(name = "ASSOCIATION_TYPE", nullable = false, length = 12)
    private String associationType;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "RECORD_STATUS", length = 10)
    private String recordStatus;

    public AcIdAssociationAudit() {
    }

    public AcIdAssociationAudit(long acIdAssociationAuditPk, String loginid, String association, String associationType) {
        this.acIdAssociationAuditPk = acIdAssociationAuditPk;
        this.loginid = loginid;
        this.association = association;
        this.associationType = associationType;
    }
    
    public AcIdAssociationAudit(long acIdAssociationAuditPk, String loginid, String association, String associationType, Date dateModified, String whoModified, String recordStatus) {
        this.acIdAssociationAuditPk = acIdAssociationAuditPk;
        this.loginid = loginid;
        this.association = association;
        this.associationType = associationType;
        this.dateModified = dateModified;
        this.whoModified = whoModified;
        this.recordStatus = recordStatus;
    }

    public AcIdAssociationAudit(String loginid, String association, String associationType, Date dateModified, String whoModified, String recordStatus) {
        this.loginid = loginid;
        this.association = association;
        this.associationType = associationType;
        this.dateModified = dateModified;
        this.whoModified = whoModified;
        this.recordStatus = recordStatus;
    }

    public long getAcIdAssociationAuditPk() {
        return acIdAssociationAuditPk;
    }

    public void setAcIdAssociationAuditPk(long acIdAssociationAuditPk) {
        this.acIdAssociationAuditPk = acIdAssociationAuditPk;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getAssociation() {
        return association;
    }

    public void setAssociation(String association) {
        this.association = association;
    }

    public String getAssociationType() {
        return associationType;
    }

    public void setAssociationType(String associationType) {
        this.associationType = associationType;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getRecordStatus() {
        return recordStatus;
    }

    public void setRecordStatus(String recordStatus) {
        this.recordStatus = recordStatus;
    }
    
    
}


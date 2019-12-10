// LINT_TAG 94A70AB147D7ED35413438DA0045C11A6253234C5973E14EACBFF48B5BB76E55
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class AcIdAssociationAudit extends DomainBase {

    private long acIdAssociationAuditPk;
    private String loginid;
    private String association;
    private String associationType;
    private Date dateModified;
    private String whoModified;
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



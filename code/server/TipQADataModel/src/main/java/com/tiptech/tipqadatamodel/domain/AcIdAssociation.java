// LINT_TAG C97A913DA41DBAE052C6D3604F418AAF131FE73A9DE1D7412C8B2624B6C4519F
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class AcIdAssociation extends DomainBase {

    private long acIdAssociationPk;
    private String loginid;
    private String association;
    private String associationType;
    private Date dateModified;
    private String whoModified;

    public AcIdAssociation() {
    }

    public AcIdAssociation(String loginid, String association, String associationType) {
        this.loginid = loginid;
        this.association = association;
        this.associationType = associationType;
    }

    public AcIdAssociation(long acIdAssociationPk, String loginid, String association, String associationType) {
        this.acIdAssociationPk = acIdAssociationPk;
        this.loginid = loginid;
        this.association = association;
        this.associationType = associationType;
    }
    
    public long getAcIdAssociationPk() {
        return acIdAssociationPk;
    }

    public void setAcIdAssociationPk(long acIdAssociationPk) {
        this.acIdAssociationPk = acIdAssociationPk;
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
    
}



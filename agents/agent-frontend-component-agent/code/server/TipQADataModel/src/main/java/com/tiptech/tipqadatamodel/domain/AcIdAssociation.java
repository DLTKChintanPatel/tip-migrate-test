// LINT_TAG 433DB9F36C9A8C9096C18D2F814227BC50EDC42D8F7BBD2DD4DBB7ABA4B678FD
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class AcIdAssociation extends DomainBase {

    private long acIdAssociationPk;
    private String loginid;
    private String association;
    private String associationType;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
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



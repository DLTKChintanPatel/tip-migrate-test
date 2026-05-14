// LINT_TAG 433DB9F36C9A8C9096C18D2F814227BC50EDC42D8F7BBD2DD4DBB7ABA4B678FD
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
@Table(name = "AC_ID_ASSOCIATION")
public class AcIdAssociation extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "AC_ID_ASSOCIATION_PK")
    private long acIdAssociationPk;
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


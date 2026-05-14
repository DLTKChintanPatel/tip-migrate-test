// LINT_TAG 26F29C080CBE6E0DD4818E3F41B31A408C58CF88DF8746E78CF500A3CDBBCD31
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
@Table(name = "CM_SUBSCRIPTION_RELATION")
public class CmSubscriptionRelation extends DomainBase {


     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "CM_SUBSCRIPTION_RELATION_PK")
     private long cmSubscriptionRelationPk;
     @Column(name = "CMSN", nullable = false)
     private long cmsn;
     @Column(name = "LOGINID", nullable = false, length = 8)
     private String loginid;
     @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
     private String businessUnit;
     @JsonSerialize(using= UTCDateSerializer.class)
     @JsonDeserialize(using= UTCDateDeserializer.class)
     @Column(name = "DATE_MODIFIED", length = 7)
     private Date dateModified;
     @Column(name = "WHO_MODIFIED", length = 8)
     private String whoModified;
     @Column(name = "SUBSCRIPTION_IDENT", length = 20)
     private String subscriptionIdent;
     
     public CmSubscriptionRelation() {}

    public long getCmSubscriptionRelationPk() {
        return cmSubscriptionRelationPk;
    }

    public void setCmSubscriptionRelationPk(long cmSubscriptionRelationPk) {
        this.cmSubscriptionRelationPk = cmSubscriptionRelationPk;
    }

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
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

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getSubscriptionIdent() {
        return subscriptionIdent;
    }

    public void setSubscriptionIdent(String subscriptionIdent) {
        this.subscriptionIdent = subscriptionIdent;
    }
}


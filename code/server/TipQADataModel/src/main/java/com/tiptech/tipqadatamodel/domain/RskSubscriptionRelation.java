// LINT_TAG 1234C06576D839838AACC8552EED9B322BFDB61E485A68D783832873308F8649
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
@Table(name = "RSK_SUBSCRIPTION_RELATION")
public class RskSubscriptionRelation  extends DomainBase {


     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "RSK_SUBSCRIPTION_RELATION_PK")
     private long rskSubscriptionRelationPk;
     @Column(name = "RSKSN", nullable = false)
     private long rsksn;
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

    public RskSubscriptionRelation() {
    }

	
    public RskSubscriptionRelation(long rskSubscriptionRelationPk, long rsksn, String loginid, String businessUnit) {
        this.rskSubscriptionRelationPk = rskSubscriptionRelationPk;
        this.rsksn = rsksn;
        this.loginid = loginid;
        this.businessUnit = businessUnit;
    }
    public RskSubscriptionRelation(long rskSubscriptionRelationPk, long rsksn, String loginid, String businessUnit, Date dateModified, String whoModified, String subscriptionIdent) {
       this.rskSubscriptionRelationPk = rskSubscriptionRelationPk;
       this.rsksn = rsksn;
       this.loginid = loginid;
       this.businessUnit = businessUnit;
       this.dateModified = dateModified;
       this.whoModified = whoModified;
       this.subscriptionIdent = subscriptionIdent;
    }

    public long getRskSubscriptionRelationPk() {
        return rskSubscriptionRelationPk;
    }

    public void setRskSubscriptionRelationPk(long rskSubscriptionRelationPk) {
        this.rskSubscriptionRelationPk = rskSubscriptionRelationPk;
    }

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }
    public String getLoginid() {
        return this.loginid;
    }
    
    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public Date getDateModified() {
        return this.dateModified;
    }
    
    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
    public String getWhoModified() {
        return this.whoModified;
    }
    
    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
    public String getSubscriptionIdent() {
        return this.subscriptionIdent;
    }
    
    public void setSubscriptionIdent(String subscriptionIdent) {
        this.subscriptionIdent = subscriptionIdent;
    }




}


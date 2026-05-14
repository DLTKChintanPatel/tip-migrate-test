// LINT_TAG FD62A7CAACFA1498B7B18830E7EC667F7D9B301F82B36036A907976B9D54A7D9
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
@Table(name = "APQ_SUBSCRIPTION_RELATION")
public class ApqSubscriptionRelation  extends DomainBase {


     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "APQ_SUBSCRIPTION_RELATION_PK")
     private long apqSubscriptionRelationPk;
     @Column(name = "APQSN", nullable = false)
     private long apqsn;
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

    public ApqSubscriptionRelation() {
    }

	
    public ApqSubscriptionRelation(long apqSubscriptionRelationPk, long apqsn, String loginid, String businessUnit) {
        this.apqSubscriptionRelationPk = apqSubscriptionRelationPk;
        this.apqsn = apqsn;
        this.loginid = loginid;
        this.businessUnit = businessUnit;
    }
    public ApqSubscriptionRelation(long apqSubscriptionRelationPk, long apqsn, String loginid, String businessUnit, Date dateModified, String whoModified, String subscriptionIdent) {
       this.apqSubscriptionRelationPk = apqSubscriptionRelationPk;
       this.apqsn = apqsn;
       this.loginid = loginid;
       this.businessUnit = businessUnit;
       this.dateModified = dateModified;
       this.whoModified = whoModified;
       this.subscriptionIdent = subscriptionIdent;
    }

    public long getApqSubscriptionRelationPk() {
        return apqSubscriptionRelationPk;
    }

    public void setApqSubscriptionRelationPk(long apqSubscriptionRelationPk) {
        this.apqSubscriptionRelationPk = apqSubscriptionRelationPk;
    }

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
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


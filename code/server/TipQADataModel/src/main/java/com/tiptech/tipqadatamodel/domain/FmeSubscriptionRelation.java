// LINT_TAG 91610B3D191697F934BCC0D3E273AFCBABBBB43ACBD22500D3B6CE46EE11D215
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "FME_SUBSCRIPTION_RELATION")
public class FmeSubscriptionRelation  extends DomainBase {


     @Id
     @GeneratedValue(strategy = GenerationType.AUTO)
     @Column(name = "FME_SUBSCRIPTION_RELATION_PK")
     private long fmeSubscriptionRelationPk;
     @Column(name = "FMESN", nullable = false)
     private long fmesn;
     @Column(name = "LOGINID", nullable = false, length = 8)
     private String loginid;
     @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
     private String businessUnit;
     @JsonSerialize(using= JsonDateDetailedSerializer.class)
     @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
     @Column(name = "DATE_MODIFIED", length = 7)
     private Date dateModified;
     @Column(name = "WHO_MODIFIED", length = 8)
     private String whoModified;
     @Column(name = "SUBSCRIPTION_IDENT", length = 20)
     private String subscriptionIdent;

    public FmeSubscriptionRelation() {
    }

	
    public FmeSubscriptionRelation(long fmeSubscriptionRelationPk, long fmesn, String loginid, String businessUnit) {
        this.fmeSubscriptionRelationPk = fmeSubscriptionRelationPk;
        this.fmesn = fmesn;
        this.loginid = loginid;
        this.businessUnit = businessUnit;
    }
    public FmeSubscriptionRelation(long fmeSubscriptionRelationPk, long fmesn, String loginid, String businessUnit, Date dateModified, String whoModified, String subscriptionIdent) {
       this.fmeSubscriptionRelationPk = fmeSubscriptionRelationPk;
       this.fmesn = fmesn;
       this.loginid = loginid;
       this.businessUnit = businessUnit;
       this.dateModified = dateModified;
       this.whoModified = whoModified;
       this.subscriptionIdent = subscriptionIdent;
    }

    public long getFmeSubscriptionRelationPk() {
        return fmeSubscriptionRelationPk;
    }

    public void setFmeSubscriptionRelationPk(long fmeSubscriptionRelationPk) {
        this.fmeSubscriptionRelationPk = fmeSubscriptionRelationPk;
    }

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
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


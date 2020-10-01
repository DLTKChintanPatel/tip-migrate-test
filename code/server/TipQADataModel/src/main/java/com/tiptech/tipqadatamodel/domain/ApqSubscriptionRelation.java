// LINT_TAG ABE1197E99E0F1AF62A09EABB73A60E7CD39BCFEED38D37614E3FBBC9A8507DB
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class ApqSubscriptionRelation  extends DomainBase {


     private long apqSubscriptionRelationPk;
     private long apqsn;
     private String loginid;
     private String businessUnit;
     @JsonSerialize(using= JsonDateDetailedSerializer.class)
     @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
     private Date dateModified;
     private String whoModified;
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



// LINT_TAG 91610B3D191697F934BCC0D3E273AFCBABBBB43ACBD22500D3B6CE46EE11D215
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class RskSubscriptionRelation  extends DomainBase {


     private long rskSubscriptionRelationPk;
     private long rsksn;
     private String loginid;
     private String businessUnit;
     @JsonSerialize(using= JsonDateDetailedSerializer.class)
     @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
     private Date dateModified;
     private String whoModified;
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



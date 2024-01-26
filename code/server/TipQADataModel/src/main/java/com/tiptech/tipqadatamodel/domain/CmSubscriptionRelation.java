// LINT_TAG 26F29C080CBE6E0DD4818E3F41B31A408C58CF88DF8746E78CF500A3CDBBCD31
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class CmSubscriptionRelation extends DomainBase {


     private long cmSubscriptionRelationPk;
     private long cmsn;
     private String loginid;
     private String businessUnit;
     @JsonSerialize(using= UTCDateSerializer.class)
     @JsonDeserialize(using= UTCDateDeserializer.class)
     private Date dateModified;
     private String whoModified;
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



// LINT_TAG B67599FB9539AA23F1687809732D474813632A6611D5601D5808D9CDC38F0835
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class QSavedQueryAcIdRel extends DomainBase {
    private long qSavedQueryAcIdRelPk;
    private long qSavedQueryId;
    private String loginid;
    @JsonProperty("rStatus")
    private String rStatus;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String businessUnit;

    public long getqSavedQueryAcIdRelPk() {
        return qSavedQueryAcIdRelPk;
    }

    public void setqSavedQueryAcIdRelPk(long qSavedQueryAcIdRelPk) {
        this.qSavedQueryAcIdRelPk = qSavedQueryAcIdRelPk;
    }

    public long getqSavedQueryId() {
        return qSavedQueryId;
    }

    public void setqSavedQueryId(long qSavedQueryId) {
        this.qSavedQueryId = qSavedQueryId;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}

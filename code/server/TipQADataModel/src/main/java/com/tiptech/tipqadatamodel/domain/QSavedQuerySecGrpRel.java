// LINT_TAG 83036A35F29C239B25BBC3AA9E8F8CF6ED521EBB0F1028EC6981EC1C4B7679DD
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class QSavedQuerySecGrpRel extends DomainBase {
    private long qSavedQuerySecGrpRelPk;
    private long qSavedQueryId;
    private long acSecurityGroupPk;
    @JsonProperty("rStatus")
    private String rStatus;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;

    public long getqSavedQuerySecGrpRelPk() {
        return qSavedQuerySecGrpRelPk;
    }

    public void setqSavedQuerySecGrpRelPk(long qSavedQuerySecGrpRelPk) {
        this.qSavedQuerySecGrpRelPk = qSavedQuerySecGrpRelPk;
    }

    public long getqSavedQueryId() {
        return qSavedQueryId;
    }

    public void setqSavedQueryId(long qSavedQueryId) {
        this.qSavedQueryId = qSavedQueryId;
    }

    public long getAcSecurityGroupPk() {
        return acSecurityGroupPk;
    }

    public void setAcSecurityGroupPk(long acSecurityGroupPk) {
        this.acSecurityGroupPk = acSecurityGroupPk;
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
}

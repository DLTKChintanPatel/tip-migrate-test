// LINT_TAG F6FE8C80CDD61EFEE85095F45DE292A3EBEB609C13F0CA6695C5BAE9A673E5AF
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.sql.Clob;
import java.util.Date;

public class GCharMngmntCharDim extends DomainBase {
    private long gCharMngmngCharDimPk;
    private long gCharMngmntBubblesPk;
    private long gCharManagementPk;
    private String businessUnit;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String accepted;
    private long critSn;
    private Clob properties;

    public long getgCharMngmngCharDimPk() {
        return gCharMngmngCharDimPk;
    }

    public void setgCharMngmngCharDimPk(long gCharMngmngCharDimPk) {
        this.gCharMngmngCharDimPk = gCharMngmngCharDimPk;
    }

    public long getgCharMngmntBubblesPk() {
        return gCharMngmntBubblesPk;
    }

    public void setgCharMngmntBubblesPk(long gCharMngmntBubblesPk) {
        this.gCharMngmntBubblesPk = gCharMngmntBubblesPk;
    }

    public long getgCharManagementPk() {
        return gCharManagementPk;
    }

    public void setgCharManagementPk(long gCharManagementPk) {
        this.gCharManagementPk = gCharManagementPk;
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

    public String getAccepted() {
        return accepted;
    }

    public void setAccepted(String accepted) {
        this.accepted = accepted;
    }

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public Clob getProperties() {
        return properties;
    }

    public void setProperties(Clob properties) {
        this.properties = properties;
    }
}

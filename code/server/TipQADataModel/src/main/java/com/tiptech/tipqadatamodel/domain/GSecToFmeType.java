// LINT_TAG 166205FFAD220E72E5E12D7B01325E8B40AABFA3C09297884D7B2DD7CD4A90EA
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class GSecToFmeType extends DomainBase {
    private long GSecToFmeTypePk;
    private String securityGroup;
    private String fmeType;
    private String businessUnit;
    private String denyCreate;
    private String denyViewEdit;
    private String allowCreate;
    private String allowEdit;
    private String allowView;
    private String allowClose;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String whoModified;

    public long getGSecToFmeTypePk() {
        return GSecToFmeTypePk;
    }

    public void setGSecToFmeTypePk(long GSecToFmeTypePk) {
        this.GSecToFmeTypePk = GSecToFmeTypePk;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getFmeType() {
        return fmeType;
    }

    public void setFmeType(String fmeType) {
        this.fmeType = fmeType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDenyCreate() {
        return denyCreate;
    }

    public void setDenyCreate(String denyCreate) {
        this.denyCreate = denyCreate;
    }

    public String getDenyViewEdit() {
        return denyViewEdit;
    }

    public void setDenyViewEdit(String denyViewEdit) {
        this.denyViewEdit = denyViewEdit;
    }

    public String getAllowCreate() {
        return allowCreate;
    }

    public void setAllowCreate(String allowCreate) {
        this.allowCreate = allowCreate;
    }

    public String getAllowEdit() {
        return allowEdit;
    }

    public void setAllowEdit(String allowEdit) {
        this.allowEdit = allowEdit;
    }

    public String getAllowView() {
        return allowView;
    }

    public void setAllowView(String allowView) {
        this.allowView = allowView;
    }

    public String getAllowClose() {
        return allowClose;
    }

    public void setAllowClose(String allowClose) {
        this.allowClose = allowClose;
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
}

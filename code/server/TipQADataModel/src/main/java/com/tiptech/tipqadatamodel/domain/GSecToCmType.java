// LINT_TAG B77DB4EA5935C1FF9BD529D8845CA13B8674A257A6A7C5BC994A0BB119D131EA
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
@Table(name = "G_SEC_TO_CM_TYPE")
public class GSecToCmType extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_SEC_TO_CM_TYPE_PK")
    private long GSecToCmTypePk;
    @Column(name = "SECURITY_GROUP", nullable = false, length = 10)
    private String securityGroup;
    @Column(name = "CM_TYPE", nullable = false, length = 4)
    private String cmType;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "DENY_CREATE", nullable = false, length = 1)
    private String denyCreate;
    @Column(name = "DENY_VIEW_EDIT", nullable = false, length = 1)
    private String denyViewEdit;
    @Column(name = "ALLOW_CREATE", nullable = false, length = 1)
    private String allowCreate;
    @Column(name = "ALLOW_EDIT", nullable = false, length = 1)
    private String allowEdit;
    @Column(name = "ALLOW_VIEW", nullable = false, length = 1)
    private String allowView;
    @Column(name = "ALLOW_CLOSE", nullable = false, length = 1)
    private String allowClose;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED")
    private Date dateModified;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "ORIG_BUSINESS_UNIT", length = 3)
    private String origBusinessUnit;

    public long getGSecToCmTypePk() {
        return GSecToCmTypePk;
    }

    public void setGSecToCmTypePk(long GSecToCmTypePk) {
        this.GSecToCmTypePk = GSecToCmTypePk;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getCmType() {
        return cmType;
    }

    public void setCmType(String cmType) {
        this.cmType = cmType;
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

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getParentRecordBusinessUnitKey() {
        return securityGroup + '-' + businessUnit;
    }
}
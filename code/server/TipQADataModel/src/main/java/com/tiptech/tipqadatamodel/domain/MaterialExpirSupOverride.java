// LINT_TAG E1D50F81157B974994031E93710B5AE98C196D3AA634A92CB054473FA398D420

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
@Table(name = "MATERIAL_EXPIR_SUP_OVERRIDE")
public class MaterialExpirSupOverride extends DomainBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "MATERIAL_EXPIR_SUP_OVERRIDE_PK")
    private long materialExpirSupOverridePk;
    @Column(name = "MOD_LINK_FROM", nullable = false, length = 20)
    private String modLinkFrom;
    @Column(name = "MOD_LINK_PK", nullable = false)
    private Long modLinkPk;
    @Column(name = "MOD_LINK_REV")
    private Long modLinkRev;
    @Column(name = "OVERRIDE_MTSN", nullable = false)
    private Long overrideMtsn;
    @Column(name = "OVERRIDE_ATTACHMENT_GRP", nullable = false)
    private Long overrideAttachmentGrp;
    @Column(name = "WHO_APPROVED", nullable = false, length = 8)
    private String whoApproved;
    @Column(name = "OVERRIDDEN_FOR", length = 8)
    private String overriddenFor;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "DATE_APPROVED", nullable = false, length = 7)
    private Date dateApproved;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    
    //non db fields
    @Transient
    private String inventoryItemNumber;    
    @Transient
    private String workOrder;
    @Transient
    private String comments;

    public long getMaterialExpirSupOverridePk() {
        return materialExpirSupOverridePk;
    }

    public void setMaterialExpirSupOverridePk(long materialExpirSupOverridePk) {
        this.materialExpirSupOverridePk = materialExpirSupOverridePk;
    }
    
    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public void setModLinkPk(Long modLinkPk) {
        this.modLinkPk = modLinkPk;
    }

    public void setModLinkRev(Long modLinkRev) {
        this.modLinkRev = modLinkRev;
    }

    public void setOverrideMtsn(Long overrideMtsn) {
        this.overrideMtsn = overrideMtsn;
    }

    public void setOverrideAttachmentGrp(Long overrideAttachmentGrp) {
        this.overrideAttachmentGrp = overrideAttachmentGrp;
    }

    public void setWhoApproved(String whoApproved) {
        this.whoApproved = whoApproved;
    }

    public void setOverriddenFor(String overriddenFor) {
        this.overriddenFor = overriddenFor;
    }

    public void setDateApproved(Date dateApproved) {
        this.dateApproved = dateApproved;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public Long getModLinkPk() {
        return modLinkPk;
    }

    public Long getModLinkRev() {
        return modLinkRev;
    }

    public Long getOverrideMtsn() {
        return overrideMtsn;
    }

    public Long getOverrideAttachmentGrp() {
        return overrideAttachmentGrp;
    }

    public String getWhoApproved() {
        return whoApproved;
    }

    public String getOverriddenFor() {
        return overriddenFor;
    }

    public Date getDateApproved() {
        return dateApproved;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public String getComments() {
        return comments;
    }
}
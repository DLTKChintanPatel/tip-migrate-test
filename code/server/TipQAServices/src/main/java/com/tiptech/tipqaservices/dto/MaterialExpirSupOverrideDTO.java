// LINT_TAG 91D5F61BF44DDD0C6B376AB81C5697F9337F56449135E0664C2F2B1A1D802235

package com.tiptech.tipqaservices.dto;

import java.util.Date;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;

public class MaterialExpirSupOverrideDTO{
    private long materialExpirSupOverridePk;
    private String modLinkFrom;
    private Long modLinkPk;
    private Long modLinkRev;
    private Long overrideMtsn;
    private Long overrideAttachmentGrp;
    private String whoApproved;
    private String overriddenFor;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateApproved;
    private String businessUnit;
    
    //non db fields
    private String inventoryItemNumber;    
    private String workOrder;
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

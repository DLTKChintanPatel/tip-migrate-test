// LINT_TAG 80C2A6A6C77C74E9BA100B8E085A9815D58C1545EC9D4597B914863321B44865
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class SmProcessCapabilityHistory implements SupplierHistoryResponseInt {
    private long srPCodesHistPk;
    private long supplierRevision;
    private long srPCodesPk;
    private String processCode;
    private String processDescription;
    private String supplierNumber;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date addDate;
    private String status;
    private String statusDescription;
    private String loginId;
    private String RStatus;
    private String businessUnit;
    private String siteCode;
    private Long processMtsn;
    private long attachmentGrp;
    private String origBusinessUnit;

    public long getSrPCodesHistPk() {
        return srPCodesHistPk;
    }

    public void setSrPCodesHistPk(long srPCodesHistPk) {
        this.srPCodesHistPk = srPCodesHistPk;
    }

    public void setSupplierRevision(long supplierRevision) {
        this.supplierRevision = supplierRevision;
    }

    public long getSrPCodesPk() {
        return srPCodesPk;
    }

    public void setSrPCodesPk(long srPCodesPk) {
        this.srPCodesPk = srPCodesPk;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getProcessDescription() {
        return processDescription;
    }

    public void setProcessDescription(String processDescription) {
        this.processDescription = processDescription;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public Date getAddDate() {
        return addDate;
    }

    public void setAddDate(Date addDate) {
        this.addDate = addDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getStatusDescription() {
        return statusDescription;
    }

    public void setStatusDescription(String statusDescription) {
        this.statusDescription = statusDescription;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public Long getProcessMtsn() {
        return processMtsn;
    }

    public void setProcessMtsn(Long processMtsn) {
        this.processMtsn = processMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    @Override
    public long getSupplierRevision() {
        return supplierRevision;
    }

    @Override
    public String getMainRecordIdentity() {
        return String.valueOf(srPCodesPk);
    }

    @Override
    public long getMtsnForHistory() {
        return processMtsn;
    }

    @Override
    public long getAttachmentGrpForHistory() {
        return attachmentGrp;
    }
}

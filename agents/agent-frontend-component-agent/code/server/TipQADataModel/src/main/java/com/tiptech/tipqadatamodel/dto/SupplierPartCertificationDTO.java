// LINT_TAG 1C94FEE0741AF4456198A4C84A695DECC7B2AD231D8B9CBC6C48A5EE0009409E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;


public class SupplierPartCertificationDTO {
    
    private long srPnCertPk;
    private String supplierNumber;
    private String partNumber;
    private String partDescription;
    private String certificationFlag;
    private String loginId;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date changeDate;
    private String businessUnit;
    private String siteCode;
    private Long pnCertMtsn;
    private long pnCertAttachmentGrp;
    private String pnCertRevCode;
    private String skipLotApproved;
    private String mfgPartNumber;
    private String hostOrganization;
    private String commentText;
    private boolean commentTextChanged;
    private boolean isDeleting;
    
    //For performance purpose only
    private boolean isExistInDb;
    private int listIndex;

    public long getSrPnCertPk() {
        return srPnCertPk;
    }

    public void setSrPnCertPk(long srPnCertPk) {
        this.srPnCertPk = srPnCertPk;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCertificationFlag() {
        return certificationFlag;
    }

    public void setCertificationFlag(String certificationFlag) {
        this.certificationFlag = certificationFlag;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Date getChangeDate() {
        return changeDate;
    }

    public void setChangeDate(Date changeDate) {
        this.changeDate = changeDate;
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

    public Long getPnCertMtsn() {
        return pnCertMtsn==null? 0 : pnCertMtsn;
    }

    public void setPnCertMtsn(Long pnCertMtsn) {
        this.pnCertMtsn = pnCertMtsn;
    }

    public long getPnCertAttachmentGrp() {
        return pnCertAttachmentGrp;
    }

    public void setPnCertAttachmentGrp(long pnCertAttachmentGrp) {
        this.pnCertAttachmentGrp = pnCertAttachmentGrp;
    }

    public String getPnCertRevCode() {
        return pnCertRevCode;
    }

    public void setPnCertRevCode(String pnCertRevCode) {
        this.pnCertRevCode = pnCertRevCode;
    }

    public String getSkipLotApproved() {
        return skipLotApproved;
    }

    public void setSkipLotApproved(String skipLotApproved) {
        this.skipLotApproved = skipLotApproved;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getCommentText() {
        return commentText;
    }

    public void setCommentText(String commentText) {
        this.commentText = commentText;
    }

    public boolean isCommentTextChanged() {
        return commentTextChanged;
    }

    public void setCommentTextChanged(boolean commentTextChanged) {
        this.commentTextChanged = commentTextChanged;
    }

    public boolean isIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(boolean isDeleting) {
        this.isDeleting = isDeleting;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }

    public boolean isIsExistInDb() {
        return isExistInDb;
    }

    public void setIsExistInDb(boolean isExistInDb) {
        this.isExistInDb = isExistInDb;
    }

    public int getListIndex() {
        return listIndex;
    }

    public void setListIndex(int listIndex) {
        this.listIndex = listIndex;
    }

    @Override
    public String toString() {
        return "SupplierPartCertificationDTO{" + "srPnCertPk=" + srPnCertPk + ", supplierNumber=" + supplierNumber + ", partNumber=" + partNumber + ", partDescription=" + partDescription + ", certificationFlag=" + certificationFlag + ", loginId=" + loginId + ", changeDate=" + changeDate + ", businessUnit=" + businessUnit + ", siteCode=" + siteCode + ", pnCertMtsn=" + pnCertMtsn + ", pnCertAttachmentGrp=" + pnCertAttachmentGrp + ", pnCertRevCode=" + pnCertRevCode + ", skipLotApproved=" + skipLotApproved + ", mfgPartNumber=" + mfgPartNumber + ", hostOrganization=" + hostOrganization + ", commentText=" + commentText + ", commentTextChanged=" + commentTextChanged + ", isDeleting=" + isDeleting + ", isExistInDb=" + isExistInDb + ", listIndex=" + listIndex + '}';
    }

}

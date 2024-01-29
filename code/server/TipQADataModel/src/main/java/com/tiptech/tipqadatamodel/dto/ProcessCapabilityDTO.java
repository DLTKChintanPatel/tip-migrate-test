// LINT_TAG 267A3EDBDE28EC9AD03EA4BE771867B49820346072E67FCBC294A60DAA92D6A5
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


public class ProcessCapabilityDTO {
    
    private long srPCodesPk;
    private String processCode;
    private String supplierNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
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
    private String processDescription;
    private String commentsText;
    private boolean commentsRevised;
    private boolean isAttachmentRevised;
    //Process code attributes
    private String processSpec;
    private String processSRev;
    private String processCategory;
    private String processIntS;
    private String processIntSRev;
    
    private String hostOrganization;
    
    //For temporory use in server
    private boolean isExistInDb;
    private int listIndex; 
            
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

    public String getStatusDescription() {
        return statusDescription;
    }

    public void setStatusDescription(String statusDescription) {
        this.statusDescription = statusDescription;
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

    public String getProcessDescription() {
        return processDescription;
    }

    public void setProcessDescription(String processDescription) {
        this.processDescription = processDescription;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public boolean isCommentsRevised() {
        return commentsRevised;
    }

    public void setCommentsRevised(boolean commentsRevised) {
        this.commentsRevised = commentsRevised;
    }

    public boolean isIsAttachmentRevised() {
        return isAttachmentRevised;
    }

    public void setIsAttachmentRevised(boolean isAttachmentRevised) {
        this.isAttachmentRevised = isAttachmentRevised;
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

    public String getProcessSpec() {
        return processSpec;
    }

    public void setProcessSpec(String processSpec) {
        this.processSpec = processSpec;
    }

    public String getProcessSRev() {
        return processSRev;
    }

    public void setProcessSRev(String processSRev) {
        this.processSRev = processSRev;
    }

    public String getProcessCategory() {
        return processCategory;
    }

    public void setProcessCategory(String processCategory) {
        this.processCategory = processCategory;
    }

    public String getProcessIntS() {
        return processIntS;
    }

    public void setProcessIntS(String processIntS) {
        this.processIntS = processIntS;
    }

    public String getProcessIntSRev() {
        return processIntSRev;
    }

    public void setProcessIntSRev(String processIntSRev) {
        this.processIntSRev = processIntSRev;
    }

    public String getHostOrganization () {
        return hostOrganization;
    }

    public void setHostOrganization ( String hostOrganization ) {
        this.hostOrganization = hostOrganization;
    }

    @Override
    public String toString() {
        return "ProcessCapabilityDTO{" + "srPCodesPk=" + srPCodesPk + ", processCode=" + processCode + ", supplierNumber=" + supplierNumber + ", addDate=" + addDate + ", status=" + status + ", statusDescription=" + statusDescription + ", loginId=" + loginId + ", RStatus=" + RStatus + ", businessUnit=" + businessUnit + ", siteCode=" + siteCode + ", processMtsn=" + processMtsn + ", attachmentGrp=" + attachmentGrp + ", origBusinessUnit=" + origBusinessUnit + ", processDescription=" + processDescription + ", commentsText=" + commentsText + ", commentsRevised=" + commentsRevised + ", isAttachmentRevised=" + isAttachmentRevised + ", processSpec=" + processSpec + ", processSRev=" + processSRev + ", processCategory=" + processCategory + ", processIntS=" + processIntS + ", processIntSRev=" + processIntSRev + ", hostOrganization=" + hostOrganization + ", isExistInDb=" + isExistInDb + ", listIndex=" + listIndex + '}';
    }
    
    
}

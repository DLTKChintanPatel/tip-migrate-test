/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import java.util.Date;


public class ProcessCapabilityDTO {
    
    private long srPCodesPk;
    private String processCode;
    private String supplierNumber;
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
    private boolean isProcessDescriptionRevised;
    private boolean isAttachmentRevised;
    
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

    public boolean isIsProcessDescriptionRevised() {
        return isProcessDescriptionRevised;
    }

    public void setIsProcessDescriptionRevised(boolean isProcessDescriptionRevised) {
        this.isProcessDescriptionRevised = isProcessDescriptionRevised;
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
    
}

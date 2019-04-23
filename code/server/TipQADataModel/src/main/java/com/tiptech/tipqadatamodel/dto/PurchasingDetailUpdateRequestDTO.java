// LINT_TAG 144B99B6B045DF9E69CBE8784B80EDF339485C9AF0A79F48F8868FF0A7F63160
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.PurchasingDetailUpdatePo;

/**
 *
 * @author pkk
 */
public class PurchasingDetailUpdateRequestDTO {

    private PurchasingDetailUpdatePo purchasingDetailRecord;
    private String rStatus;
    private String masterBusinessUnit;
    private String businessUnit;
    private String activateOutboundPoRouting;
    private String newRouteCode;
    private String newInspRequired;
    private String rStatusNeedsUpdate;
    private String newPlanningStatus;
    private long purchaseNotesMtsn;
    private String purchaseNotes;
    private boolean purchaseNotesChanged;
    private long attachmentGrp;
    private String isAttachmentRevised;
    private String loginId;

    public PurchasingDetailUpdatePo getPurchasingDetailRecord() {
        return purchasingDetailRecord;
    }

    public void setPurchasingDetailRecord(PurchasingDetailUpdatePo purchasingDetailRecord) {
        this.purchasingDetailRecord = purchasingDetailRecord;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getActivateOutboundPoRouting() {
        return activateOutboundPoRouting;
    }

    public void setActivateOutboundPoRouting(String activateOutboundPoRouting) {
        this.activateOutboundPoRouting = activateOutboundPoRouting;
    }

    public String getNewRouteCode() {
        return newRouteCode;
    }

    public void setNewRouteCode(String newRouteCode) {
        this.newRouteCode = newRouteCode;
    }

    public String getNewInspRequired() {
        return newInspRequired;
    }

    public void setNewInspRequired(String newInspRequired) {
        this.newInspRequired = newInspRequired;
    }

    public String getrStatusNeedsUpdate() {
        return rStatusNeedsUpdate;
    }

    public String getNewPlanningStatus() {
        return newPlanningStatus;
    }

    public void setNewPlanningStatus(String newPlanningStatus) {
        this.newPlanningStatus = newPlanningStatus;
    }

    public void setrStatusNeedsUpdate(String rStatusNeedsUpdate) {
        this.rStatusNeedsUpdate = rStatusNeedsUpdate;
    }

    public String getPurchaseNotes() {
        return purchaseNotes;
    }

    public void setPurchaseNotes(String purchaseNotes) {
        this.purchaseNotes = purchaseNotes;
    }

    public long getPurchaseNotesMtsn() {
        return purchaseNotesMtsn;
    }

    public void setPurchaseNotesMtsn(long purchaseNotesMtsn) {
        this.purchaseNotesMtsn = purchaseNotesMtsn;
    }

    public boolean isPurchaseNotesChanged() {
        return purchaseNotesChanged;
    }

    public void setPurchaseNotesChanged(boolean purchaseNotesChanged) {
        this.purchaseNotesChanged = purchaseNotesChanged;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getIsAttachmentRevised() {
        return isAttachmentRevised;
    }

    public void setIsAttachmentRevised(String isAttachmentRevised) {
        this.isAttachmentRevised = isAttachmentRevised;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Purchasing Detail Update request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}

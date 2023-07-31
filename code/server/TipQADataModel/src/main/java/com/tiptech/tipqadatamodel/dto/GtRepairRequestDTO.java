// LINT_TAG 7FA29F9A99F56798BF9A63F6329593265F6E4CBA575473222AC243E6A345D88A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class GtRepairRequestDTO extends BaseRequestDTO{
    
    
     private String toolNum;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class) 
     private Date repairStartDate;
     private String repairHrs;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class) 
     private Date repairEndDate;
     private BigDecimal repairCost;
     private String repairCode;
     private String loginid;
     private Long repairMtsn;
     private Long ncsn;
     private String repairedBy;
     private long repairSn;
     private String businessUnit;
     private String workOrder;
     private long attachmentGrp;
     private String gtype;
     private String replaceByToolNum;
     private String purchaseOrder;
     private String ncRequired;
     private String replaceAction;
     @JsonProperty("RStatus")
     private String RStatus;
     private boolean isNew;
     private String isCommentModified;
     private String commentText;
     private String ncNumber;
     private String ncStatus;
     private String stockRoom;
     private List<String> warningAccepted;
     private boolean continueWithoutValidation;
     private String categoryCode;

    private boolean isDeletingOrReactivating;


    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public Date getRepairStartDate() {
        return repairStartDate;
    }

    public void setRepairStartDate(Date repairStartDate) {
        this.repairStartDate = repairStartDate;
    }

    public String getRepairHrs() {
        return repairHrs;
    }

    public void setRepairHrs(String repairHrs) {
        this.repairHrs = repairHrs;
    }

    public Date getRepairEndDate() {
        return repairEndDate;
    }

    public void setRepairEndDate(Date repairEndDate) {
        this.repairEndDate = repairEndDate;
    }

    public BigDecimal getRepairCost() {
        return repairCost;
    }

    public void setRepairCost(BigDecimal repairCost) {
        this.repairCost = repairCost;
    }

    public String getRepairCode() {
        return repairCode;
    }

    public void setRepairCode(String repairCode) {
        this.repairCode = repairCode;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public Long getRepairMtsn() {
        return repairMtsn;
    }

    public void setRepairMtsn(Long repairMtsn) {
        this.repairMtsn = repairMtsn;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getRepairedBy() {
        return repairedBy;
    }

    public void setRepairedBy(String repairedBy) {
        this.repairedBy = repairedBy;
    }

    public long getRepairSn() {
        return repairSn;
    }

    public void setRepairSn(long repairSn) {
        this.repairSn = repairSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getReplaceByToolNum() {
        return replaceByToolNum;
    }

    public void setReplaceByToolNum(String replaceByToolNum) {
        this.replaceByToolNum = replaceByToolNum;
    }

    public String getPurchaseOrder() {
        return purchaseOrder;
    }

    public void setPurchaseOrder(String purchaseOrder) {
        this.purchaseOrder = purchaseOrder;
    }

    public String getNcRequired() {
        return ncRequired;
    }

    public void setNcRequired(String ncRequired) {
        this.ncRequired = ncRequired;
    }

    public String getReplaceAction() {
        return replaceAction;
    }

    public void setReplaceAction(String replaceAction) {
        this.replaceAction = replaceAction;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    
    
    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public String getIsCommentModified() {
        return isCommentModified;
    }

    public void setIsCommentModified(String isCommentModified) {
        this.isCommentModified = isCommentModified;
    }

    public String getCommentText() {
        return commentText;
    }

    public void setCommentText(String commentText) {
        this.commentText = commentText;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public List<String> getWarningAccepted() {
        return warningAccepted;
    }

    public void setWarningAccepted(List<String> warningAccepted) {
        this.warningAccepted = warningAccepted;
    }

    public boolean isContinueWithoutValidation() {
        return continueWithoutValidation;
    }

    public void setContinueWithoutValidation(boolean continueWithoutValidation) {
        this.continueWithoutValidation = continueWithoutValidation;
    }

    public String getCategoryCode() {
        return categoryCode;
    }

    public void setCategoryCode(String categoryCode) {
        this.categoryCode = categoryCode;
    }

    public boolean isIsDeletingOrReactivating() {
        return isDeletingOrReactivating;
    }

    public void setIsDeletingOrReactivating(boolean deletingOrReactivating) {
        isDeletingOrReactivating = deletingOrReactivating;
    }
}

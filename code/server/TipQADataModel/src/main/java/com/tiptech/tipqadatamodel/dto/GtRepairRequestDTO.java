// LINT_TAG FF92A0845B3C8B025B968839AC7D3CE48632F96F6F55C5C977C3AD4261346D52
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author SriHarsha
 */
public class GtRepairRequestDTO extends BaseRequestDTO{
    
    
     private String toolNum;
     private Date repairStartDate;
     private String repairHrs;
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
    
}

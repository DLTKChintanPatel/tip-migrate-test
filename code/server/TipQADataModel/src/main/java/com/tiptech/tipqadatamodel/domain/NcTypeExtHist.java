// LINT_TAG D042BA4CF9A83C07C85FACF0DDB3EFA64BA2FF6260282746C9E47BDD8DE995BE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import java.math.BigDecimal;

/**
 *
 * @author Paul
 */
public class NcTypeExtHist {

    private long ncTypeHistPk;
    private long ncTypePk;
    private long typeRev;
    private String businessUnit;
    private String typeCode;
    private String lockCommodity;
    private String commodityValidate;
    private String endusePartModelValidate;
    private String lockPartFam;
    private String gtCommRefValidate;
    private String lockProdGroup;
    private String lockProdSubgroup;
    private String lockNcReleaseNum;
    private String lockStepOrder;
    private String lockSubstepOrder;
    private String lockNcEndItemSn;
    private String forceDefectLoc;
    private String notiTempltWarnUser;
    private String notiTempltEscalation;
    private String notiTempltAssigned;
    private String notiTempltApproved;
    private String notiTempltTaskCompleted;
    private String useEmailForNc;
    private String useEmailForApproved;
    private String useEmailForTaskCompleted;
    private String notiTempltReassigned;
    private String lockPnRevFldGen;
    private String editDateDueWoReverse;
    private String appliesToSfeIp;
    private String appliesToSfeSn;
    private String appliesToShopFloor;
    private BigDecimal autoCloseBelowExtendedCost;
    private String editCustomerWoReverse;
    private String ownerValidate;
    private String discrepancyDesc;
    private String dispositionDesc;
    private String editOwnerWoReverse;
    private String validateResponsibleUser;
    private String forceCustNcNum;
    private String forceSalesOrderNum;
    private String forceSalesOrderLineNum;
    private String forceEndItemSn;
    private String reqApprRejectComment;
    private String reqApprRejectReason;

    // one-to-one
    @JsonIgnore
    private NcTypeHist ncTypeHist;

    public NcTypeExtHist() {
        this.lockCommodity = "F";
        this.lockPnRevFldGen = "F";
        this.commodityValidate = "O";
        this.endusePartModelValidate = "O";
        this.lockPartFam = "F";
        this.gtCommRefValidate = "O";
        this.lockProdGroup = "F";
        this.lockProdSubgroup = "F";
        this.lockNcReleaseNum = "F";
        this.lockStepOrder = "F";
        this.lockSubstepOrder = "F";
        this.lockNcEndItemSn = "F";
        this.forceDefectLoc = "F";
        this.validateResponsibleUser = "O";
        this.reqApprRejectReason = "N";
        this.reqApprRejectComment = "N";

    }

    public long getNcTypeHistPk() {
        return ncTypeHistPk;
    }

    public void setNcTypeHistPk(long ncTypeHistPk) {
        this.ncTypeHistPk = ncTypeHistPk;
    }

    public long getNcTypePk() {
        return ncTypePk;
    }

    public void setNcTypePk(long ncTypePk) {
        this.ncTypePk = ncTypePk;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public String getLockCommodity() {
        return lockCommodity;
    }

    public void setLockCommodity(String lockCommodity) {
        this.lockCommodity = lockCommodity;
    }

    public String getCommodityValidate() {
        return commodityValidate;
    }

    public void setCommodityValidate(String commodityValidate) {
        this.commodityValidate = commodityValidate;
    }

    public String getEndusePartModelValidate() {
        return endusePartModelValidate;
    }

    public void setEndusePartModelValidate(String endusePartModelValidate) {
        this.endusePartModelValidate = endusePartModelValidate;
    }

    public String getLockPartFam() {
        return lockPartFam;
    }

    public void setLockPartFam(String lockPartFam) {
        this.lockPartFam = lockPartFam;
    }

    public String getGtCommRefValidate() {
        return gtCommRefValidate;
    }

    public void setGtCommRefValidate(String gtCommRefValidate) {
        this.gtCommRefValidate = gtCommRefValidate;
    }

    public String getLockProdGroup() {
        return lockProdGroup;
    }

    public void setLockProdGroup(String lockProdGroup) {
        this.lockProdGroup = lockProdGroup;
    }

    public String getLockProdSubgroup() {
        return lockProdSubgroup;
    }

    public void setLockProdSubgroup(String lockProdSubgroup) {
        this.lockProdSubgroup = lockProdSubgroup;
    }

    public String getLockNcReleaseNum() {
        return lockNcReleaseNum;
    }

    public void setLockNcReleaseNum(String lockNcReleaseNum) {
        this.lockNcReleaseNum = lockNcReleaseNum;
    }

    public String getLockStepOrder() {
        return lockStepOrder;
    }

    public void setLockStepOrder(String lockStepOrder) {
        this.lockStepOrder = lockStepOrder;
    }

    public String getLockSubstepOrder() {
        return lockSubstepOrder;
    }

    public void setLockSubstepOrder(String lockSubstepOrder) {
        this.lockSubstepOrder = lockSubstepOrder;
    }

    public String getLockNcEndItemSn() {
        return lockNcEndItemSn;
    }

    public void setLockNcEndItemSn(String lockNcEndItemSn) {
        this.lockNcEndItemSn = lockNcEndItemSn;
    }

    public String getForceDefectLoc() {
        return forceDefectLoc;
    }

    public void setForceDefectLoc(String forceDefectLoc) {
        this.forceDefectLoc = forceDefectLoc;
    }

    public NcTypeHist getNcTypeHist() {
        return ncTypeHist;
    }

    public void setNcTypeHist(NcTypeHist ncTypeHist) {
        this.ncTypeHist = ncTypeHist;
    }

    public String getNotiTempltWarnUser() {
        return notiTempltWarnUser;
    }

    public void setNotiTempltWarnUser(String notiTempltWarnUser) {
        this.notiTempltWarnUser = notiTempltWarnUser;
    }

    public String getNotiTempltEscalation() {
        return notiTempltEscalation;
    }

    public void setNotiTempltEscalation(String notiTempltEscalation) {
        this.notiTempltEscalation = notiTempltEscalation;
    }

    public String getNotiTempltAssigned() {
        return notiTempltAssigned;
    }

    public void setNotiTempltAssigned(String notiTempltAssigned) {
        this.notiTempltAssigned = notiTempltAssigned;
    }

    public String getNotiTempltApproved() {
        return notiTempltApproved;
    }

    public void setNotiTempltApproved(String notiTempltApproved) {
        this.notiTempltApproved = notiTempltApproved;
    }

    public String getNotiTempltTaskCompleted() {
        return notiTempltTaskCompleted;
    }

    public void setNotiTempltTaskCompleted(String notiTempltTaskCompleted) {
        this.notiTempltTaskCompleted = notiTempltTaskCompleted;
    }

    public String getUseEmailForNc() {
        return useEmailForNc;
    }

    public void setUseEmailForNc(String useEmailForNc) {
        this.useEmailForNc = useEmailForNc;
    }

    public String getUseEmailForApproved() {
        return useEmailForApproved;
    }

    public void setUseEmailForApproved(String useEmailForApproved) {
        this.useEmailForApproved = useEmailForApproved;
    }

    public String getUseEmailForTaskCompleted() {
        return useEmailForTaskCompleted;
    }

    public void setUseEmailForTaskCompleted(String useEmailForTaskCompleted) {
        this.useEmailForTaskCompleted = useEmailForTaskCompleted;
    }

    public String getNotiTempltReassigned() {
        return notiTempltReassigned;
    }

    public void setNotiTempltReassigned(String notiTempltReassigned) {
        this.notiTempltReassigned = notiTempltReassigned;
    }

    public String getLockPnRevFldGen() {
        return lockPnRevFldGen;
    }

    public void setLockPnRevFldGen(String lockPnRevFldGen) {
        this.lockPnRevFldGen = lockPnRevFldGen;
    }

    public String getEditDateDueWoReverse() {
        return editDateDueWoReverse;
    }

    public void setEditDateDueWoReverse(String editDateDueWoReverse) {
        this.editDateDueWoReverse = editDateDueWoReverse;
    }

    public String getAppliesToSfeIp() {
        return appliesToSfeIp;
    }

    public void setAppliesToSfeIp(String appliesToSfeIp) {
        this.appliesToSfeIp = appliesToSfeIp;
    }

    public String getAppliesToSfeSn() {
        return appliesToSfeSn;
    }

    public void setAppliesToSfeSn(String appliesToSfeSn) {
        this.appliesToSfeSn = appliesToSfeSn;
    }

    public String getAppliesToShopFloor() {
        return appliesToShopFloor;
    }

    public void setAppliesToShopFloor(String appliesToShopFloor) {
        this.appliesToShopFloor = appliesToShopFloor;
    }

    public BigDecimal getAutoCloseBelowExtendedCost() {
        return autoCloseBelowExtendedCost;
    }

    public void setAutoCloseBelowExtendedCost(BigDecimal autoCloseBelowExtendedCost) {
        this.autoCloseBelowExtendedCost = autoCloseBelowExtendedCost;
    }

    public String getEditCustomerWoReverse() {
        return editCustomerWoReverse;
    }

    public void setEditCustomerWoReverse(String editCustomerWoReverse) {
        this.editCustomerWoReverse = editCustomerWoReverse;
    }

    public String getOwnerValidate() {
        return ownerValidate;
    }

    public void setOwnerValidate(String ownerValidate) {
        this.ownerValidate = ownerValidate;
    }

    public String getDiscrepancyDesc() {
        return discrepancyDesc;
    }

    public void setDiscrepancyDesc(String discrepancyDesc) {
        this.discrepancyDesc = discrepancyDesc;
    }

    public String getDispositionDesc() {
        return dispositionDesc;
    }

    public void setDispositionDesc(String dispositionDesc) {
        this.dispositionDesc = dispositionDesc;
    }

    public String getEditOwnerWoReverse() {
        return editOwnerWoReverse;
    }

    public void setEditOwnerWoReverse(String editOwnerWoReverse) {
        this.editOwnerWoReverse = editOwnerWoReverse;
    }

    public String getValidateResponsibleUser() {
        return validateResponsibleUser;
    }

    public void setValidateResponsibleUser(String validateResponsibleUser) {
        this.validateResponsibleUser = validateResponsibleUser;
    }
    
    public String getForceCustNcNum() {
        return forceCustNcNum;
    }
    
    public void setForceCustNcNum(String forceCustNcNum) {
        this.forceCustNcNum = forceCustNcNum;
    }
    
    public String getForceSalesOrderNum() {
        return forceSalesOrderNum;
    }
    
    public void setForceSalesOrderNum(String forceSalesOrderNum) {
        this.forceSalesOrderNum = forceSalesOrderNum;
    }
    
    public String getForceSalesOrderLineNum() {
        return forceSalesOrderLineNum;
    }
    
    public void setForceSalesOrderLineNum(String forceSalesOrderLineNum) {
        this.forceSalesOrderLineNum = forceSalesOrderLineNum;
    }
    
    public String getForceEndItemSn() {
        return forceEndItemSn;
    }
    
    public void setForceEndItemSn(String forceEndItemSn) {
        this.forceEndItemSn = forceEndItemSn;
    }

    public String getReqApprRejectComment() {
        return reqApprRejectComment;
    }

    public void setReqApprRejectComment(String reqApprRejectComment) {
        this.reqApprRejectComment = reqApprRejectComment;
    }

    public String getReqApprRejectReason() {
        return reqApprRejectReason;
    }

    public void setReqApprRejectReason(String reqApprRejectReason) {
        this.reqApprRejectReason = reqApprRejectReason;
    }
}

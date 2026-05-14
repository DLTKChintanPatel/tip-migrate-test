// LINT_TAG 89663D5CEDD01C527F86132BF54DDE03165AF5E5FBC119F01B61DBE011FE0353
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author aef
 */
@Entity
@Table(name = "G_OPERATION_EXT")
public class GOperationExt extends DomainBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "OPERATION_EXT_ID")
    private long operationExtId;
    @Column(name = "OPERATION_CODE", nullable = false, length = 15)
    private String operationCode;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    private long revision; //links to gOperation or gOperationHist
    @Column(name = "REQ_SFE_WITNESS", nullable = false, length = 1)
    private String reqSfeWitness;
    @Column(name = "PLAN_NUMBER", nullable = false)
    private long planNumber;
    @Column(name = "PLAN_REVISION", nullable = false)
    private long planRevision;
    @Column(name = "PLAN_APPROVAL_STATUS", length = 8)
    private String planApprovalStatus;
    @Column(name = "COMMON_OPERATION", length = 1)
    private String commonOperation;
    @Column(name = "G_OPERATION_PK")
    private Long GOperationPk;
    @Column(name = "APPROVAL_MTSN")
    private Long approvalMtsn;
    @Column(name = "ATTACH_GRP_APPR")
    private Long attachGrpAppr;
    @Column(name = "ALLOW_PROCESS_PRERELEASE_TCM", length = 1)
    private String allowProcessPreReleaseTcm;
    @Column(name = "ALLOW_GROUP_OP_COMPLETION", length = 1)
    private String allowGroupOpCompletion;
    @Column(name = "APPLIES_TO_TC", nullable = false, length = 1)
    private String appliesToTc;
    @Column(name = "APPLIES_TO_MFG", nullable = false, length = 1)
    private String appliesToMfg;
    @Column(name = "CLONE_ASSOCIATED_SPEC_INST", nullable = false, length = 1)
    private String cloneAssociatedSpecInst;
    @Column(name = "APPROVAL_GROUP", length = 8)
    private String approvalGroup;
    @Column(name = "ALLOW_EDIT_PIECE_LEVEL_DATA", nullable = false, length = 1)
    private String allowEditPieceLevelData;
    @Column(name = "WITNESS_EMAIL_TEMPLT", length = 100)
    private String witnessEmailTemplt;
    @Column(name = "INSPECT_APPROVAL_GRP", length = 8)
    private String inspectApprovalGrp;
    @Column(name = "ACTION_ITEM_EMAIL_TEMPLT", length = 100)
    private String actionItemEmailTemplt;
    @Column(name = "ALW_PROC_OPEN_ACTION_ITEM", length = 1)
    private String alwProcOpenActionItem;

    public String getAppliesToMfg() {
        return appliesToMfg;
    }

    public void setAppliesToMfg(String appliesToMfg) {
        this.appliesToMfg = appliesToMfg;
    }

    public String getAppliesToTc() {
        return appliesToTc;
    }

    public void setAppliesToTc(String appliesToTc) {
        this.appliesToTc = appliesToTc;
    }

    public GOperationExt() {
        super();
    }

    public GOperationExt(String operationCode, String businessUnit, long revision, String reqSfeWitness) {
        this.operationCode = operationCode;
        this.businessUnit = businessUnit;
        this.revision = revision;
        this.reqSfeWitness = reqSfeWitness;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getReqSfeWitness() {
        return reqSfeWitness;
    }

    public void setReqSfeWitness(String reqSfeWitness) {
        this.reqSfeWitness = reqSfeWitness;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public String getCommonOperation() {
        return commonOperation;
    }

    public void setCommonOperation(String commonOperation) {
        this.commonOperation = commonOperation;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

    public Long getGOperationPk() {
        return GOperationPk;
    }

    public void setGOperationPk(Long GOperationPk) {
        this.GOperationPk = GOperationPk;
    }


    public Long getApprovalMtsn() {
        return approvalMtsn;
    }

    public void setApprovalMtsn(Long approvalMtsn) {
        this.approvalMtsn = approvalMtsn;
    }

    public Long getAttachGrpAppr() {
        return attachGrpAppr;
    }

    public void setAttachGrpAppr(Long attachGrpAppr) {
        this.attachGrpAppr = attachGrpAppr;
    }

    public long getOperationExtId() {
        return operationExtId;
    }

    public void setOperationExtId(long operationExtId) {
        this.operationExtId = operationExtId;
    }

    public String getAllowProcessPreReleaseTcm() {
        return allowProcessPreReleaseTcm;
    }

    public void setAllowProcessPreReleaseTcm(String allowProcessPreReleaseTcm) {
        this.allowProcessPreReleaseTcm = allowProcessPreReleaseTcm;
    }

    public String getAllowGroupOpCompletion() {
        return allowGroupOpCompletion;
    }

    public void setAllowGroupOpCompletion(String allowGroupOpCompletion) {
        this.allowGroupOpCompletion = allowGroupOpCompletion;
    }

    public String getCloneAssociatedSpecInst() {
        return cloneAssociatedSpecInst;
    }

    public void setCloneAssociatedSpecInst(String cloneAssociatedSpecInst) {
        this.cloneAssociatedSpecInst = cloneAssociatedSpecInst;
    }
    
    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getAllowEditPieceLevelData() {
        return allowEditPieceLevelData == null ? "F" : allowEditPieceLevelData;
    }

    public void setAllowEditPieceLevelData(String allowEditPieceLevelData) {
        this.allowEditPieceLevelData = allowEditPieceLevelData;
    }

    public String getWitnessEmailTemplt() {
        return witnessEmailTemplt;
    }

    public void setWitnessEmailTemplt(String witnessEmailTemplt) {
        this.witnessEmailTemplt = witnessEmailTemplt;
    }

    public String getInspectApprovalGrp() {
        return inspectApprovalGrp;
    }

    public void setInspectApprovalGrp(String inspectApprovalGrp) {
        this.inspectApprovalGrp = inspectApprovalGrp;
    }

    public String getActionItemEmailTemplt() {
        return actionItemEmailTemplt;
    }

    public void setActionItemEmailTemplt(String actionItemEmailTemplt) {
        this.actionItemEmailTemplt = actionItemEmailTemplt;
    }

    public String getAlwProcOpenActionItem() {
        return alwProcOpenActionItem;
    }

    public void setAlwProcOpenActionItem(String alwProcOpenActionItem) {
        this.alwProcOpenActionItem = alwProcOpenActionItem;
    }
}
// LINT_TAG 89663D5CEDD01C527F86132BF54DDE03165AF5E5FBC119F01B61DBE011FE0353
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author aef
 */
public class GOperationExt extends DomainBase{
    private long operationExtId;
    private String operationCode;
    private String businessUnit;
    private long revision; //links to gOperation or gOperationHist
    private String reqSfeWitness;
    private long planNumber;
    private long planRevision;
    private String planApprovalStatus;
    private String commonOperation;
    private Long GOperationPk;
    private Long approvalMtsn;
    private Long attachGrpAppr;
    private String allowProcessPreReleaseTcm;
    private String allowGroupOpCompletion;
    private String appliesToTc;
    private String appliesToMfg;
    private String cloneAssociatedSpecInst;
    private String approvalGroup;
    private String allowEditPieceLevelData;
    private String witnessEmailTemplt;
    private String inspectApprovalGrp;
    private String actionItemEmailTemplt;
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

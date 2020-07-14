// LINT_TAG CB1166F0763714769110227E34CF533F8E049254E08596D39851202E921727BA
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
    private String appliesToMfgPlan;

    public String getAppliesToMfgPlan() {
        return appliesToMfgPlan;
    }

    public void setAppliesToMfgPlan(String appliesToMfgPlan) {
        this.appliesToMfgPlan = appliesToMfgPlan;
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
    
}

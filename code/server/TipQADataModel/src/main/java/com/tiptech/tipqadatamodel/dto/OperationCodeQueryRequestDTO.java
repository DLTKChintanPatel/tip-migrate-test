// LINT_TAG 22754A828117914188C11DD17B63EDACC99140550277C14F7B4FB5B9CF793249
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class OperationCodeQueryRequestDTO {
    @JsonProperty("gOperationPk")
    private long GOperationPk;
    private String operationCode;
    private String operationDesc;
    private String rStatus;
    private long defectPopupSn;
    private String appliesToIp;
    private String appliesToRouting;
    private String appliesToNc;
    private String appliesToSpc;
    private String appliesToTc;
    private String appliesToMfg;
    private String businessUnit;
    private String useAsDevhistRec;
    private String routeCode;
    private String launchExternalType;
    private String opControlFromHost;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    private String reworkStep;
    private String useForFaiProcessing;
    private String useFactoryToOperation;
    private String factory;
    //optional query parameter
    private String allowQueryLbuCodeMaint;
    //extension table
    private String reqSfeWitness;
    private String customDataCaptureEnabled;
    private String segmentType;
    private String segmentName;
    private String defaultSegmentLabel;
    private Long planNumber;
    private Long planRevision;
    private String commonOperation;
    private String cloneAssociatedSpecInst;
    private String approvalGroup;
    private String inspectApprovalGrp;
    private String alwProcOpenActionItem;
    //list of operations
    private List<String> opCodeList = new ArrayList<>();
    private String filterOpcodeFindForm;
    private String allowProcessPreReleaseTcm;
    private String allowGrpOpCompletion;
    //filter based on sfe params
    private List<String> launchExternalTypeList;
    private Boolean queryLbu = false;

    public Boolean getQueryLbu() {
        return queryLbu;
    }

    public void setQueryLbu(Boolean queryLbu) {
        this.queryLbu = queryLbu;
    }

    public long getGOperationPk() {
        return GOperationPk;
    }

    public void setGOperationPk(long GOperationPk) {
        this.GOperationPk = GOperationPk;
    }
    
    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public long getDefectPopupSn() {
        return defectPopupSn;
    }

    public void setDefectPopupSn(long defectPopupSn) {
        this.defectPopupSn = defectPopupSn;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToRouting() {
        return appliesToRouting;
    }

    public void setAppliesToRouting(String appliesToRouting) {
        this.appliesToRouting = appliesToRouting;
    }

    public String getAppliesToNc() {
        return appliesToNc;
    }

    public void setAppliesToNc(String appliesToNc) {
        this.appliesToNc = appliesToNc;
    }

    public String getAppliesToSpc() {
        return appliesToSpc;
    }

    public void setAppliesToSpc(String appliesToSpc) {
        this.appliesToSpc = appliesToSpc;
    }

    public String getAppliesToTc() {
        return appliesToTc;
    }

    public void setAppliesToTc(String appliesToTc) {
        this.appliesToTc = appliesToTc;
    }

    public String getAppliesToMfg() {
        return appliesToMfg;
    }

    public void setAppliesToMfg(String appliesToMfg) {
        this.appliesToMfg = appliesToMfg;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getUseAsDevhistRec() {
        return useAsDevhistRec;
    }

    public void setUseAsDevhistRec(String useAsDevhistRec) {
        this.useAsDevhistRec = useAsDevhistRec;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getLaunchExternalType() {
        return launchExternalType;
    }

    public void setLaunchExternalType(String launchExternalType) {
        this.launchExternalType = launchExternalType;
    }

    public String getOpControlFromHost() {
        return opControlFromHost;
    }

    public void setOpControlFromHost(String opControlFromHost) {
        this.opControlFromHost = opControlFromHost;
    }

    public String getOpControlInspection() {
        return opControlInspection;
    }

    public void setOpControlInspection(String opControlInspection) {
        this.opControlInspection = opControlInspection;
    }

    public String getOpControlManufacturing() {
        return opControlManufacturing;
    }

    public void setOpControlManufacturing(String opControlManufacturing) {
        this.opControlManufacturing = opControlManufacturing;
    }

    public String getOpControlOsp() {
        return opControlOsp;
    }

    public void setOpControlOsp(String opControlOsp) {
        this.opControlOsp = opControlOsp;
    }

    public String getReworkStep() {
        return reworkStep;
    }

    public void setReworkStep(String reworkStep) {
        this.reworkStep = reworkStep;
    }

    public String getUseForFaiProcessing() {
        return useForFaiProcessing;
    }

    public void setUseForFaiProcessing(String useForFaiProcessing) {
        this.useForFaiProcessing = useForFaiProcessing;
    }
    
    public String getUseFactoryToOperation() {
        return useFactoryToOperation;
    }

    public void setUseFactoryToOperation(String useFactoryToOperation) {
        this.useFactoryToOperation = useFactoryToOperation;
    }

    public String getFactory() {
        return factory;
    }

    public void setFactory(String factory) {
        this.factory = factory;
    }

    public String getAllowQueryLbuCodeMaint() {
        return allowQueryLbuCodeMaint;
    }

    public void setAllowQueryLbuCodeMaint(String allowQueryLbuCodeMaint) {
        this.allowQueryLbuCodeMaint = allowQueryLbuCodeMaint;
    }
    
    //extension table
    public String getReqSfeWitness() {
        return reqSfeWitness;
    }

    public void setReqSfeWitness(String reqSfeWitness) {
        this.reqSfeWitness = reqSfeWitness;
    }

    public String getCustomDataCaptureEnabled() {
        return customDataCaptureEnabled;
    }

    public void setCustomDataCaptureEnabled(String customDataCaptureEnabled) {
        this.customDataCaptureEnabled = customDataCaptureEnabled;
    }

    public String getSegmentType() {
        return segmentType;
    }

    public void setSegmentType(String segmentType) {
        this.segmentType = segmentType;
    }

    public String getSegmentName() {
        return segmentName;
    }

    public void setSegmentName(String segmentName) {
        this.segmentName = segmentName;
    }

    public String getDefaultSegmentLabel() {
        return defaultSegmentLabel;
    }

    public void setDefaultSegmentLabel(String defaultSegmentLabel) {
        this.defaultSegmentLabel = defaultSegmentLabel;
    }

    public List<String> getOpCodeList() {
        return opCodeList;
    }

    public void setOpCodeList(List<String> opCodeList) {
        this.opCodeList = opCodeList;
    }
    
    public void addOpCodeList(String opCodeList) {
        this.opCodeList.add(opCodeList);
    }

    public String getFilterOpcodeFindForm() {
        return filterOpcodeFindForm;
    }

    public void setFilterOpcodeFindForm(String filterOpcodeFindForm) {
        this.filterOpcodeFindForm = filterOpcodeFindForm;
    }

    public Long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(Long planNumber) {
        this.planNumber = planNumber;
    }

    public String getCommonOperation() {
        return commonOperation;
    }

    public void setCommonOperation(String commonOperation) {
        this.commonOperation = commonOperation;
    }

    public void setPlanRevision(Long planRevision) {
        this.planRevision = planRevision;
    }

    public Long getPlanRevision() {
        return planRevision;
    }

    public String getAllowProcessPreReleaseTcm() {
        return allowProcessPreReleaseTcm;
    }

    public void setAllowProcessPreReleaseTcm(String allowProcessPreReleaseTcm) {
        this.allowProcessPreReleaseTcm = allowProcessPreReleaseTcm;
    }

    public String getAllowGrpOpCompletion() {
        return allowGrpOpCompletion;
    }

    public void setAllowGrpOpCompletion(String allowGrpOpCompletion) {
        this.allowGrpOpCompletion = allowGrpOpCompletion;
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

    public List<String> getLaunchExternalTypeList() {
        return launchExternalTypeList;
    }

    public void setLaunchExternalTypeList(List<String> launchExternalTypeList) {
        this.launchExternalTypeList = launchExternalTypeList;
    }

    public String getInspectApprovalGrp() {
        return inspectApprovalGrp;
    }

    public void setInspectApprovalGrp(String inspectApprovalGrp) {
        this.inspectApprovalGrp = inspectApprovalGrp;
    }

    public String getAlwProcOpenActionItem() {
        return alwProcOpenActionItem;
    }

    public void setAlwProcOpenActionItem(String alwProcOpenActionItem) {
        this.alwProcOpenActionItem = alwProcOpenActionItem;
    }
}

// LINT_TAG BCE604BA6F9FF7E37CFFAAE73F355CFF9AFAF58775DA9807FD5BC629F31B51A1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author rjw
 */
public class SnProcRequestDTO extends BaseDTO {
    private String operator;
    private String businessUnit;
    private String operationCode;
    private String transactionType;
    private Long stepOrder;
    private Long stepOrderSub;
    private String workOrder;
    private String lotCode;
    private String heatCode;
    private String dateCode;
    private String traceCode;
    private String designate;
    private String compVend;
    private String siteCode;    
    private Long opcodeRevision;
    private Long ncsn;
    private String ncnumber;
    private String ncLetter;
    private Long ncQtyNc;
    private String defectCode;
    private Long defectQty;
//    private String defectNum;
    private String whoModified;
    private String workCenter;
    private String componentPart;
    private List<String> serialnum;
    private String partNumber;
    private String partRevision;
    private String fromHost;
    private String reworkStep;
    private Boolean reinspect;
    private Boolean accepted;
    private Long dateCodeQuantity;
    private String ncSummary;
    private long attachmentGrp;
    private boolean isAttachmentRevised;
    private String resultsMemo;
    private Long failureSn; 
    private Long failureGrouping; 
    private Long failureParent;
    private String loginId;
    private String snPopupType;
    private Long customPopupRevision;
    private String opControlInspection;
    private String inspectionPartRev;
    private Long transHistMtsn;
    private Date opdatetime;
    private Date hostLastImportDate;
    private String personnelId;
    private boolean fromTestInspectScreen;

    public SnProcRequestDTO () {
        this.serialnum = new ArrayList<>();
    }

    public Date getOpdatetime() {
        return opdatetime;
    }

    public void setOpdatetime(Date opdatetime) {
        this.opdatetime = opdatetime;
    }

    public String getLabelPrinted() {
        return labelPrinted;
    }

    public void setLabelPrinted(String labelPrinted) {
        this.labelPrinted = labelPrinted;
    }
    private String labelPrinted;
    
    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public void setStepOrder(BigDecimal stepOrder) {
        this.stepOrder = stepOrder.longValue();
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public void setStepOrderSub(BigDecimal stepOrderSub) {
        this.stepOrderSub = stepOrderSub.longValue();
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public Long getOpcodeRevision() {
        return opcodeRevision;
    }

    public void setOpcodeRevision(Long opcodeRevision) {
        this.opcodeRevision = opcodeRevision;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public Long getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(Long ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public void setNcQtyNc(BigDecimal ncQtyNc) {
        this.ncQtyNc = ncQtyNc.longValue();
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public Long getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(Long defectQty) {
        this.defectQty = defectQty;
    }
    
    public void setDefectQty(BigDecimal defectQty) {
        if(defectQty != null){
            this.defectQty = defectQty.longValue();
        }
        else{
            this.defectQty = null;
        }
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getComponentPart() {
        return componentPart;
    }

    public void setComponentPart(String componentPart) {
        this.componentPart = componentPart;
    }

    public List<String> getSerialnum() {
        return serialnum;
    }

    public void setSerialnum(List<String> serialnum) {
        this.serialnum = serialnum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

//    public String getDefectNum() {
//        return defectNum;
//    }
//
//    public void setDefectNum(String defectNum) {
//        this.defectNum = defectNum;
//    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getFromHost() {
        return fromHost;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }

    public String getReworkStep() {
        return reworkStep;
    }

    public void setReworkStep(String reworkStep) {
        this.reworkStep = reworkStep;
    }

    public Boolean getReinspect() {
        return reinspect;
    }

    public void setReinspect(Boolean reinspect) {
        this.reinspect = reinspect;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public Boolean getAccepted() {
        return accepted;
    }

    public void setAccepted(Boolean accepted) {
        this.accepted = accepted;
    }

    public Long getDateCodeQuantity() {
        return dateCodeQuantity;
    }

    public void setDateCodeQuantity(Long dateCodeQuantity) {
        this.dateCodeQuantity = dateCodeQuantity;
    }

    public void setDateCodeQuantity(BigDecimal dateCodeQuantity) {
        this.dateCodeQuantity = dateCodeQuantity.longValue();
    }    

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public boolean isIsAttachmentRevised() {
        return isAttachmentRevised;
    }

    public void setIsAttachmentRevised(boolean isAttachmentRevised) {
        this.isAttachmentRevised = isAttachmentRevised;
    }

    public String getResultsMemo() {
        return resultsMemo;
    }

    public void setResultsMemo(String resultsMemo) {
        this.resultsMemo = resultsMemo;
    }

    public Long getFailureSn() {
        return failureSn;
    }

    public void setFailureSn(Long failureSn) {
        this.failureSn = failureSn;
    }

    public Long getFailureGrouping() {
        return failureGrouping;
    }

    public void setFailureGrouping(Long failureGrouping) {
        this.failureGrouping = failureGrouping;
    }

    public Long getFailureParent() {
        return failureParent;
    }

    public void setFailureParent(Long failureParent) {
        this.failureParent = failureParent;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getDesignate() {
        return designate;
    }

    public void setDesignate(String designate) {
        this.designate = designate;
    }

    public String getCompVend() {
        return compVend;
    }

    public void setCompVend(String compVend) {
        this.compVend = compVend;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getSnPopupType() {
        return snPopupType;
    }

    public void setSnPopupType(String snPopupType) {
        this.snPopupType = snPopupType;
    }

    public Long getCustomPopupRevision() {
        return customPopupRevision;
    }

    public void setCustomPopupRevision(Long customPopupRevision) {
        this.customPopupRevision = customPopupRevision;
    }  

    public String getOpControlInspection() {
        return opControlInspection;
    }

    public void setOpControlInspection(String opControlInspection) {
        this.opControlInspection = opControlInspection;
    }

    public String getInspectionPartRev() {
        return inspectionPartRev;
    }

    public void setInspectionPartRev(String inspectionPartRev) {
        this.inspectionPartRev = inspectionPartRev;
    }

    public Long getTransHistMtsn() {
        return transHistMtsn;
    }

    public void setTransHistMtsn(Long transHistMtsn) {
        this.transHistMtsn = transHistMtsn;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public boolean isFromTestInspectScreen() {
        return fromTestInspectScreen;
    }

    public void setFromTestInspectScreen(boolean fromTestInspectScreen) {
        this.fromTestInspectScreen = fromTestInspectScreen;
    }
}

// LINT_TAG A26D5E1372B6A941894302E6EE3DC257FD61917D67C0355D66E3765BF486FA85
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

/**
 *
 * @author CSD5597
 */
public class WorkOrderTravelerDetailReportDTO {

    private String workorder;
    private String stepOrderDesc;
    private String operationCode;
    private String operationStatus;
    private String whoModified;
    private String operationDesc;
    private BigDecimal orderQty;
    private Long stepOrder;
    private Long stepOrderSub;
    private Long changeEventNum;
    private Long gworkOrderOperStepsPk;
    private Long stepSn;
    private List<WorkOrderTravelerInProcessInspectionDTO> procesInspectionList;
    private List<WorkOrderTravelerTransactionSequencesDTO> transactionSequencesList;
    private Map<String, List<WorkOrderTravelerInProcessInspectionDTO>> procesInspectionListBySerial;
    private Map<String, List<WorkOrderTravelerTransactionSequencesDTO>> transactionSequencesListBySerial;
    private List<SnSpecInstructionsDTO> specInstructionList;
    private List<ShopDataBatchForReportDTO> shopDataBatchList;
    private List<SfeClockSubDTO> sfeClockData;
    private List<OperationNotesSubDTO> operationNotesList;

    public WorkOrderTravelerDetailReportDTO(Object[] element) {
        this.stepOrder = ((BigDecimal) element[0]).longValue();
        this.stepOrderDesc = (String) element[1];
        this.stepOrderSub = ((BigDecimal) element[2]).longValue();
        this.operationCode = (String) element[3];
        this.operationStatus = (String) element[4];
        this.whoModified = (String) element[5];
        this.operationDesc = (String) element[6];
        this.changeEventNum = ((BigDecimal) element[7]).longValue();
        this.gworkOrderOperStepsPk = element[8] != null ? ((BigDecimal) element[8]).longValue() : 0L;
        this.orderQty = element[9] != null ? new BigDecimal( ( (Number) element[9] ).toString() ) : BigDecimal.ZERO;
        this.stepSn = element[10] != null ? ((BigDecimal) element[10]).longValue() : 0L;
    }

    public Long getChangeEventNum() {
        return changeEventNum;
    }

    public void setChangeEventNum(Long changeEventNum) {
        this.changeEventNum = changeEventNum;
    }

    public String getWorkorder() {
        return workorder;
    }

    public void setWorkorder(String workorder) {
        this.workorder = workorder;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public List<WorkOrderTravelerInProcessInspectionDTO> getProcesInspectionList() {
        return procesInspectionList;
    }

    public void setProcesInspectionList(List<WorkOrderTravelerInProcessInspectionDTO> procesInspectionList) {
        this.procesInspectionList = procesInspectionList;
    }

    public List<WorkOrderTravelerTransactionSequencesDTO> getTransactionSequencesList() {
        return transactionSequencesList;
    }

    public void setTransactionSequencesList(List<WorkOrderTravelerTransactionSequencesDTO> transactionSequencesList) {
        this.transactionSequencesList = transactionSequencesList;
    }

    public Map<String, List<WorkOrderTravelerInProcessInspectionDTO>> getProcesInspectionListBySerial() {
        return procesInspectionListBySerial;
    }

    public void setProcesInspectionListBySerial(Map<String, List<WorkOrderTravelerInProcessInspectionDTO>> procesInspectionListBySerial) {
        this.procesInspectionListBySerial = procesInspectionListBySerial;
    }

    public Map<String, List<WorkOrderTravelerTransactionSequencesDTO>> getTransactionSequencesListBySerial() {
        return transactionSequencesListBySerial;
    }

    public void setTransactionSequencesListBySerial(Map<String, List<WorkOrderTravelerTransactionSequencesDTO>> transactionSequencesListBySerial) {
        this.transactionSequencesListBySerial = transactionSequencesListBySerial;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public Long getGworkOrderOperStepsPk() {
        return gworkOrderOperStepsPk;
    }

    public void setGworkOrderOperStepsPk(Long gworkOrderOperStepsPk) {
        this.gworkOrderOperStepsPk = gworkOrderOperStepsPk;
    }

    public List<SnSpecInstructionsDTO> getSpecInstructionList() {
        return specInstructionList;
    }

    public void setSpecInstructionList(List<SnSpecInstructionsDTO> specInstructionList) {
        this.specInstructionList = specInstructionList;
    }

    public List<ShopDataBatchForReportDTO> getShopDataBatchList() {
        return shopDataBatchList;
    }

    public void setShopDataBatchList(List<ShopDataBatchForReportDTO> shopDataBatchList) {
        this.shopDataBatchList = shopDataBatchList;
    }

    public BigDecimal getOrderQty() {
        return orderQty;
    }

    public void setOrderQty(BigDecimal orderQty) {
        this.orderQty = orderQty;
    }

    public List<SfeClockSubDTO> getSfeClockData() {
        return sfeClockData;
    }

    public void setSfeClockData(List<SfeClockSubDTO> sfeClockData) {
        this.sfeClockData = sfeClockData;
    }

    public List<OperationNotesSubDTO> getOperationNotesList() { return operationNotesList; }

    public void setOperationNotesList(List<OperationNotesSubDTO> operationNotesList) { this.operationNotesList = operationNotesList; }

    public Long getStepSn() { return stepSn; }

    public void setStepSn(Long stepSn) { this.stepSn = stepSn; }

    @Override
    public String toString() {
        return "WorkOrderTravelerDetailReportDTO{" +
                "workorder='" + workorder + '\'' +
                ", stepOrderDesc='" + stepOrderDesc + '\'' +
                ", operationCode='" + operationCode + '\'' +
                ", operationStatus='" + operationStatus + '\'' +
                ", whoModified='" + whoModified + '\'' +
                ", operationDesc='" + operationDesc + '\'' +
                ", orderQty=" + orderQty +
                ", stepOrder=" + stepOrder +
                ", stepOrderSub=" + stepOrderSub +
                ", changeEventNum=" + changeEventNum +
                ", gworkOrderOperStepsPk=" + gworkOrderOperStepsPk +
                ", stepSn=" + stepSn +
                ", procesInspectionList=" + procesInspectionList +
                ", transactionSequencesList=" + transactionSequencesList +
                ", procesInspectionListBySerial=" + procesInspectionListBySerial +
                ", transactionSequencesListBySerial=" + transactionSequencesListBySerial +
                ", specInstructionList=" + specInstructionList +
                ", shopDataBatchList=" + shopDataBatchList +
                ", sfeClockData=" + sfeClockData +
                ", operationNotesList=" + operationNotesList +
                '}';
    }
}

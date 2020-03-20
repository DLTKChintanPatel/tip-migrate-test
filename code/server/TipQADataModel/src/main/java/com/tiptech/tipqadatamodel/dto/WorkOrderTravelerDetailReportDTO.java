// LINT_TAG 48735CFA36BAFD688F92C9E48FE463DA401597894C0B62AAA016DD30C16D8EDC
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
    private String operationStaus;
    private String whoModified;
    private String operationDesc;
    private BigDecimal stepOrder;
    private Long changeEventNum;
    private List<WorkOrderTravelerInProcessInspectionDTO> procesInspectionList;
    private List<WorkOrderTravelerTransactionSequencesDTO> transactionSequencesList;
    private Map<String, List<WorkOrderTravelerInProcessInspectionDTO>> procesInspectionListBySerial;
    private Map<String, List<WorkOrderTravelerTransactionSequencesDTO>> transactionSequencesListBySerial;

    public WorkOrderTravelerDetailReportDTO(Object[] element) {
        this.stepOrder = (BigDecimal) element[0];
        this.stepOrderDesc = (String) element[1];
        this.operationCode = (String) element[2];
        this.operationStaus = (String) element[3];
        this.whoModified = (String) element[4];
        this.operationDesc = (String) element[5];
        this.changeEventNum = ((BigDecimal) element[6]).longValue();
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

    public String getOperationStaus() {
        return operationStaus;
    }

    public void setOperationStaus(String operationStaus) {
        this.operationStaus = operationStaus;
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

    public BigDecimal getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(BigDecimal stepOrder) {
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

}

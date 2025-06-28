// LINT_TAG 7929BDBCEAC6FF92A5AD5C0D75B08F50E10B3D924AF4807078C7E6847E19D522
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import lombok.AllArgsConstructor;

import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;

@AllArgsConstructor
public class StgWorkOrderOperationSteps extends StgBase {
    private long workOrderOperationStepsId;
    private long workOrderRouteHeaderId;
    private long stepOrder;
    private String stepOrderDesc;
    private String operationCode;
    private String workCenter;
    private String operationStatus;
    private String deptCode;
    private String reworkType;
    private String processCode;
    private String toolNum;
    private String priorityOverrideType;
    private String skillLevel;
    private String launchExternalType;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "OPERATION_REMARKS", columnDefinition = "CLOB", nullable = true)
    private Clob operationRemarksClob;
    private String operationRemarks;     // Non-DB field
    private String altOperation;
    private String operationDesc;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    private Date hostLastImportDate;
    private Long stepOrderSub;
    private BigDecimal operationHours;

    public StgWorkOrderOperationSteps() {
    }

    public long getWorkOrderOperationStepsId() {
        return workOrderOperationStepsId;
    }

    public void setWorkOrderOperationStepsId(long workOrderOperationStepsId) {
        this.workOrderOperationStepsId = workOrderOperationStepsId;
    }

    public long getWorkOrderRouteHeaderId() {
        return workOrderRouteHeaderId;
    }

    public void setWorkOrderRouteHeaderId(long workOrderRouteHeaderId) {
        this.workOrderRouteHeaderId = workOrderRouteHeaderId;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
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

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getDeptCode() {
        return deptCode;
    }

    public void setDeptCode(String deptCode) {
        this.deptCode = deptCode;
    }

    public String getReworkType() {
        return reworkType;
    }

    public void setReworkType(String reworkType) {
        this.reworkType = reworkType;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getPriorityOverrideType() {
        return priorityOverrideType;
    }

    public void setPriorityOverrideType(String priorityOverrideType) {
        this.priorityOverrideType = priorityOverrideType;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getLaunchExternalType() {
        return launchExternalType;
    }

    public void setLaunchExternalType(String launchExternalType) {
        this.launchExternalType = launchExternalType;
    }

    public Clob getOperationRemarksClob() {
        return operationRemarksClob;
    }

    public void setOperationRemarksClob(Clob operationRemarksClob) throws SQLException {
        this.operationRemarksClob = operationRemarksClob;
        this.operationRemarks = clobToString(operationRemarksClob);
    }

    public String getOperationRemarks() {
        return operationRemarks;
    }

    public void setOperationRemarks(String operationRemarks) throws SQLException {
        this.operationRemarks = operationRemarks;
        this.operationRemarksClob = stringToClob(operationRemarks);
    }

    public String getAltOperation() {
        return altOperation;
    }

    public void setAltOperation(String altOperation) {
        this.altOperation = altOperation;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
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

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public BigDecimal getOperationHours() {
        return operationHours;
    }

    public void setOperationHours(BigDecimal operationHours) {
        this.operationHours = operationHours;
    }

    @Override
    public String toString() {
        return "StgWorkOrderOperationSteps{" +
                "workOrderOperationStepsId=" + workOrderOperationStepsId +
                ", workOrderRouteHeaderId=" + workOrderRouteHeaderId +
                ", stepOrder=" + stepOrder +
                ", stepOrderDesc='" + stepOrderDesc + '\'' +
                ", operationCode='" + operationCode + '\'' +
                ", workCenter='" + workCenter + '\'' +
                ", operationStatus='" + operationStatus + '\'' +
                ", deptCode='" + deptCode + '\'' +
                ", reworkType='" + reworkType + '\'' +
                ", processCode='" + processCode + '\'' +
                ", toolNum='" + toolNum + '\'' +
                ", priorityOverrideType='" + priorityOverrideType + '\'' +
                ", skillLevel='" + skillLevel + '\'' +
                ", launchExternalType='" + launchExternalType + '\'' +
                ", operationRemarks='" + operationRemarks + '\'' +
                ", altOperation='" + altOperation + '\'' +
                ", operationDesc='" + operationDesc + '\'' +
                ", opControlInspection='" + opControlInspection + '\'' +
                ", opControlManufacturing='" + opControlManufacturing + '\'' +
                ", opControlOsp='" + opControlOsp + '\'' +
                ", hostLastImportDate=" + hostLastImportDate +
                ", stepOrderSub=" + stepOrderSub +
                ", operationHours=" + operationHours +
                '}';
    }
}

// LINT_TAG 4C53B848FBE1202237A8AE6DCD8D75AC5ABEC095FE16312D0802914306D6C003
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
import java.util.Comparator;
import java.util.Date;

@AllArgsConstructor
public class StgRouting extends StgMasterBase {

    private long routeCodeId;
    private String routeCode;
    private String operationCode;
    private String workOrder;
    private String routingRevision;
    private String routeDesc;
    private String supersedePrev;
    private long stepOrder;
    private String operationDesc;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "OPERATION_REMARKS", columnDefinition = "CLOB", nullable = true)
    private Clob operationRemarksClob;
    private String operationRemarks;     // Non-DB field
    private String workCenter;
    private String operationStatus;
    private String deptCode;
    private String reworkType;
    private String processCode;
    private String toolNum;
    private String priorityOverrideType;
    private String skillLevel;
    private String launchExternalType;
    private String whoModified;
    private Date dateModified;
    private String stepOrderDesc;
    private String altOperation;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    
    private String typeRecord;
    private String routeReleased;
    private String routeType;
    private long routingSequenceId;
    private String alternate;
    private Long stepOrderSub;
    private long routeNumber;
    private BigDecimal operationHours;
    private Date startDate;
    private Date endDate;

    public StgRouting() {
        this.routeNumber = 1L;
    }

    public long getRouteCodeId() {
        return routeCodeId;
    }

    public void setRouteCodeId(long routeCodeId) {
        this.routeCodeId = routeCodeId;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

        public String getRoutingRevision() {
        return routingRevision;
    }

    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    public String getRouteDesc() {
        return routeDesc;
    }

    public void setRouteDesc(String routeDesc) {
        this.routeDesc = routeDesc;
    }

    public String getSupersedePrev() {
        return supersedePrev;
    }

    public void setSupersedePrev(String supersedePrev) {
        this.supersedePrev = supersedePrev;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public Clob getOperationRemarksClob() {
        return operationRemarksClob;
    }

    public void setOperationRemarksClob(Clob operationRemarksClob) throws SQLException{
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

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public String getAltOperation() {
        return altOperation;
    }

    public void setAltOperation(String altOperation) {
        this.altOperation = altOperation;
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

    public String getTypeRecord() {
        return typeRecord;
    }

    public void setTypeRecord(String typeRecord) {
        this.typeRecord = typeRecord;
    }

    public String getRouteReleased() {
        return routeReleased;
    }

    public void setRouteReleased(String routeReleased) {
        this.routeReleased = routeReleased;
    }

    public String getRouteType() {
        return routeType;
    }

    public void setRouteType(String routeType) {
        this.routeType = routeType;
    }

    public long getRoutingSequenceId() {
        return routingSequenceId;
    }

    public void setRoutingSequenceId(long routingSequenceId) {
        this.routingSequenceId = routingSequenceId;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public BigDecimal getOperationHours() {
        return operationHours;
    }

    public void setOperationHours(BigDecimal operationHours) {
        this.operationHours = operationHours;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        if(stepOrderSub == null) {
            this.stepOrderSub = 1L;
        } else {
            this.stepOrderSub = stepOrderSub;
        }
    }

    public Date getStartDate() { return startDate; }
    public void setStartDate(Date startDate) { this.startDate = startDate; }

    public Date getEndDate() { return endDate; }
    public void setEndDate(Date endDate) { this.endDate = endDate; }

    public long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
    }

    @Override
    public String toString() {
        return "StgRouting{" +
                "routeCodeId=" + routeCodeId +
                ", routeCode='" + routeCode + '\'' +
                ", operationCode='" + operationCode + '\'' +
                ", workOrder='" + workOrder + '\'' +
                ", routingRevision='" + routingRevision + '\'' +
                ", routeDesc='" + routeDesc + '\'' +
                ", supersedePrev='" + supersedePrev + '\'' +
                ", stepOrder=" + stepOrder +
                ", operationDesc='" + operationDesc + '\'' +
                ", operationRemarks='" + operationRemarks + '\'' +
                ", workCenter='" + workCenter + '\'' +
                ", operationStatus='" + operationStatus + '\'' +
                ", deptCode='" + deptCode + '\'' +
                ", reworkType='" + reworkType + '\'' +
                ", processCode='" + processCode + '\'' +
                ", toolNum='" + toolNum + '\'' +
                ", priorityOverrideType='" + priorityOverrideType + '\'' +
                ", skillLevel='" + skillLevel + '\'' +
                ", launchExternalType='" + launchExternalType + '\'' +
                ", whoModified='" + whoModified + '\'' +
                ", dateModified=" + dateModified +
                ", stepOrderDesc='" + stepOrderDesc + '\'' +
                ", altOperation='" + altOperation + '\'' +
                ", opControlInspection='" + opControlInspection + '\'' +
                ", opControlManufacturing='" + opControlManufacturing + '\'' +
                ", opControlOsp='" + opControlOsp + '\'' +
                ", typeRecord='" + typeRecord + '\'' +
                ", routeReleased='" + routeReleased + '\'' +
                ", routeType='" + routeType + '\'' +
                ", routingSequenceId=" + routingSequenceId +
                ", alternate='" + alternate + '\'' +
                ", stepOrderSub=" + stepOrderSub +
                ", routeNumber=" + routeNumber +
                ", operationHours=" + operationHours +
                '}';
    }

    public static Comparator<StgRouting> routingAgentRecordComparator = (stgRouting1, stgRouting2) ->
            Comparator.comparing(StgRouting::getRouteCode)
            .thenComparingLong(StgRouting::getRoutingSequenceId)
            .thenComparingLong(StgRouting::getRouteNumber)
            .thenComparing(StgRouting::getBusinessUnit)
            .thenComparing(StgRouting::getRoutingRevision, Comparator.nullsFirst(Comparator.naturalOrder()))
            .thenComparing(StgRouting::getAlternate, Comparator.nullsFirst(Comparator.naturalOrder()))
            .compare(stgRouting1, stgRouting2);

}

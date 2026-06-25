// LINT_TAG 678F91638422D9E376AC91ECA1606CE3AC1A331D7A2F0355D39F34F9EEAFF61C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author Paul
 */
public class SFETraceableItemDTO {

    private String workOrder;
    private String priority;
    private Long prioritySequence;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date schCompleteDate;
    private String serialnum;
    private String operator;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date opdatetime;
    private String partNumber;
    private String partRevision;
    private String lastOperation;
    private Long stepOrder;
    private Long stepOrderSub;
    private String nextOperation;
    private Long nextOperationStepOrder;
    private Long nextOperationStepOrderSub;
    private String workCenter;
    private String factoryCode;
    private String locateCode;
    private String passFail;
    private Long ncsn;
    private Long revision;
    private String whoModified;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date dateModified;
    private String storedUid;
    private String concatenatedUid;
    private String itemType;
    private String project;
    private Long orderQty;
    private String templateRouteCodeUsed;
    private Long templateRouteRevUsed;
    private String planner;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date jobdate;
    private String workOrderStatus;
    private Long lineQty;
    private String heatCode;
    private String dateCode;
    private String lotCode;
    private String traceCode;
    private String partIsOnHold;
    private String partDesc;
    private Long auditTrailRevision;
    private Long workOrderNoteMtsn;
    private Long templateRoutingSeqIdUsed;
    private String rStatus;
    private Long woSerialCount;
    private String unitOfMeasure;
    private String partCriticalityCode;
    private String moistureSensitivityLevel;
    private String commodityCode;
    private String partFamily;
    private long planNumber;
    private long planRevision;
    private String businessUnit;
    private long routeNumber;

    private String projectDesc;
    private String nextWorkCenter;
    private String dynamicKey;
    private String planApprovalStatus;
    private Long holdStepOrder;
    private Long holdStepOrderSub;
    private Long changeEventNum;

    public SFETraceableItemDTO () {
    }

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
    }

    public String getPriority () {
        return priority;
    }

    public void setPriority ( String priority ) {
        this.priority = priority;
    }

    public Long getPrioritySequence () {
        return prioritySequence;
    }

    public void setPrioritySequence ( Long prioritySequence ) {
        this.prioritySequence = (prioritySequence == null) ? 0L : prioritySequence;
    }

    public Date getSchCompleteDate () {
        return schCompleteDate;
    }

    public void setSchCompleteDate ( Date schCompleteDate ) {
        this.schCompleteDate = schCompleteDate;
    }

    public String getSerialnum () {
        return serialnum;
    }

    public void setSerialnum ( String serialnum ) {
        this.serialnum = serialnum;
    }

    public String getOperator () {
        return operator;
    }

    public void setOperator ( String operator ) {
        this.operator = operator;
    }

    public Date getOpdatetime () {
        return opdatetime;
    }

    public void setOpdatetime ( Date opdatetime ) {
        this.opdatetime = opdatetime;
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }

    public String getPartRevision () {
        return partRevision;
    }

    public void setPartRevision ( String partRevision ) {
        this.partRevision = partRevision;
    }

    public String getLastOperation () {
        return lastOperation;
    }

    public void setLastOperation ( String lastOperation ) {
        this.lastOperation = lastOperation;
    }

    public Long getStepOrder () {
        return stepOrder;
    }

    public void setStepOrder ( Long stepOrder ) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub () {
        return stepOrderSub;
    }

    public void setStepOrderSub ( Long stepOrderSub ) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getNextOperation () {
        return nextOperation;
    }

    public void setNextOperation ( String nextOperation ) {
        this.nextOperation = nextOperation;
    }

    public Long getNextOperationStepOrder () {
        return nextOperationStepOrder;
    }

    public void setNextOperationStepOrder ( Long nextOperationStepOrder ) {
        this.nextOperationStepOrder = nextOperationStepOrder;
    }

    public Long getNextOperationStepOrderSub () {
        return nextOperationStepOrderSub;
    }

    public void setNextOperationStepOrderSub ( Long nextOperationStepOrderSub ) {
        this.nextOperationStepOrderSub = nextOperationStepOrderSub;
    }

    public String getWorkCenter () {
        return workCenter;
    }

    public void setWorkCenter ( String workCenter ) {
        this.workCenter = workCenter;
    }

    public String getFactoryCode () {
        return factoryCode;
    }

    public void setFactoryCode ( String factoryCode ) {
        this.factoryCode = factoryCode;
    }

    public String getLocateCode () {
        return locateCode;
    }

    public void setLocateCode ( String locateCode ) {
        this.locateCode = locateCode;
    }

    public String getPassFail () {
        return passFail;
    }

    public void setPassFail ( String passFail ) {
        this.passFail = passFail;
    }

    public Long getNcsn () {
        return ncsn;
    }

    public void setNcsn ( Long ncsn ) {
        this.ncsn = ncsn;
    }

    public Long getRevision () {
        return revision;
    }

    public void setRevision ( Long revision ) {
        this.revision = revision;
    }

    public String getWhoModified () {
        return whoModified;
    }

    public void setWhoModified ( String whoModified ) {
        this.whoModified = whoModified;
    }

    public Date getDateModified () {
        return dateModified;
    }

    public void setDateModified ( Date dateModified ) {
        this.dateModified = dateModified;
    }

    public String getStoredUid () {
        return storedUid;
    }

    public void setStoredUid ( String storedUid ) {
        this.storedUid = storedUid;
    }

    public String getConcatenatedUid () {
        return concatenatedUid;
    }

    public void setConcatenatedUid ( String concatenatedUid ) {
        this.concatenatedUid = concatenatedUid;
    }

    public String getItemType () {
        return itemType;
    }

    public void setItemType ( String itemType ) {
        this.itemType = itemType;
    }

    public String getProject () {
        return project;
    }

    public void setProject ( String project ) {
        this.project = project;
    }

    public Long getOrderQty() {
        return orderQty;
    }

    public void setOrderQty(Long orderQty) {
        this.orderQty = orderQty;
    }

    public String getTemplateRouteCodeUsed () {
        return templateRouteCodeUsed;
    }

    public void setTemplateRouteCodeUsed ( String templateRouteCodeUsed ) {
        this.templateRouteCodeUsed = templateRouteCodeUsed;
    }

    public Long getTemplateRouteRevUsed () {
        return templateRouteRevUsed;
    }

    public void setTemplateRouteRevUsed ( Long templateRouteRevUsed ) {
        this.templateRouteRevUsed = templateRouteRevUsed;
    }

    public String getPlanner () {
        return planner;
    }

    public void setPlanner ( String planner ) {
        this.planner = planner;
    }

    public Date getJobdate () {
        return jobdate;
    }

    public void setJobdate ( Date jobdate ) {
        this.jobdate = jobdate;
    }

    public String getWorkOrderStatus () {
        return workOrderStatus;
    }

    public void setWorkOrderStatus ( String workOrderStatus ) {
        this.workOrderStatus = workOrderStatus;
    }

    public Long getLineQty () {
        return lineQty;
    }

    public void setLineQty ( Long lineQty ) {
        this.lineQty = lineQty;
    }

    public String getHeatCode () {
        return heatCode;
    }

    public void setHeatCode ( String heatCode ) {
        this.heatCode = heatCode;
    }

    public String getDateCode () {
        return dateCode;
    }

    public void setDateCode ( String dateCode ) {
        this.dateCode = dateCode;
    }

    public String getLotCode () {
        return lotCode;
    }

    public void setLotCode ( String lotCode ) {
        this.lotCode = lotCode;
    }

    public String getTraceCode () {
        return traceCode;
    }

    public void setTraceCode ( String traceCode ) {
        this.traceCode = traceCode;
    }

    public String getPartIsOnHold () {
        return partIsOnHold;
    }

    public void setPartIsOnHold ( String partIsOnHold ) {
        this.partIsOnHold = partIsOnHold;
    }

    public String getPartDesc () {
        return partDesc;
    }

    public void setPartDesc ( String partDesc ) {
        this.partDesc = partDesc;
    }

    public Long getWorkOrderNoteMtsn () {
        return workOrderNoteMtsn;
    }

    public void setWorkOrderNoteMtsn ( Long workOrderNoteMtsn ) {
        this.workOrderNoteMtsn = workOrderNoteMtsn;
    }

    public Long getTemplateRoutingSeqIdUsed () {
        return templateRoutingSeqIdUsed;
    }

    public void setTemplateRoutingSeqIdUsed ( Long templateRoutingSeqIdUsed ) {
        this.templateRoutingSeqIdUsed = templateRoutingSeqIdUsed;
    }

    public Long getAuditTrailRevision () {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision ( Long auditTrailRevision ) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public String getRStatus () {
        return this.getrStatus();
    }

    public void setRStatus ( String rStatus ) {
        this.setrStatus(rStatus);
    }

    public Long getWoSerialCount () {
        return woSerialCount;
    }

    public void setWoSerialCount ( Long woSerialCount ) {
        this.woSerialCount = woSerialCount;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getMoistureSensitivityLevel() {
        return moistureSensitivityLevel;
    }

    public void setMoistureSensitivityLevel(String moistureSensitivityLevel) {
        this.moistureSensitivityLevel = moistureSensitivityLevel;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }

    public String getPartFamily() {
        return partFamily;
    }

    public void setPartFamily(String partFamily) {
        this.partFamily = partFamily;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public String getProjectDesc() {
        return projectDesc;
    }

    public String getNextWorkCenter() {
        return nextWorkCenter;
    }

    public void setNextWorkCenter(String nextWorkCenter) {
        this.nextWorkCenter = nextWorkCenter;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
    }

    public String getDynamicKey() {
        return dynamicKey;
    }

    public void setDynamicKey(String dynamicKey) {
        this.dynamicKey = dynamicKey;
    }

    public String getPlanApprovalStatus() {
        return planApprovalStatus;
    }

    public void setPlanApprovalStatus(String planApprovalStatus) {
        this.planApprovalStatus = planApprovalStatus;
    }

    public Long getHoldStepOrder() {
        return holdStepOrder;
    }

    public void setHoldStepOrder(Long holdStepOrder) {
        this.holdStepOrder = holdStepOrder;
    }

    public Long getHoldStepOrderSub() {
        return holdStepOrderSub;
    }

    public void setHoldStepOrderSub(Long holdStepOrderSub) {
        this.holdStepOrderSub = holdStepOrderSub;
    }

    public Long getChangeEventNum() {
        return changeEventNum;
    }

    public void setChangeEventNum(Long changeEventNum) {
        this.changeEventNum = changeEventNum;
    }
}

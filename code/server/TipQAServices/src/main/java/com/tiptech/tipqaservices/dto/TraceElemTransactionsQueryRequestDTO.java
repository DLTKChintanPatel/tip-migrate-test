// LINT_TAG 9FCE956333D6B933DFD9BB8D1011AEEDB652A39F77F91DFCE23CE41DAD4FC1E7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class TraceElemTransactionsQueryRequestDTO extends BaseRequestDTO{
    private String serialNumber ;
    private String dateCode ;
    private String lotCode ;
    private String heatCode ;
    private String traceCode ;
    private String partNumber ;
    private String workOrder ;
    private String prevWorkOrder ;
    private String workCenter ;
    private String factoryCode ;
    private String locationCode ;
    private String toolNumber ;
    private Long sequenceNumber ;
    private String operator ;
    private Long queueHours ;
    private String partRevision ;
    private String inspectionPartRevision ;
    private String operationCode ;
    private Long stepOrder ;
    private Long subStepOrder ;
    private String inspection ;
    private String manuf ;
    private String osp ;
    private String nextOperationCode ;
    private Long nextOperationStepOrder ;
    private Long nextOperationSubStepOrder ;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfOperationFrom ;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfOperationTo ;
    private String ncNumber ;
    private String operatorResponsible ;
    private String defectCode ;
    private String referenceDesignator ;
    private Long defectQuantity ;
    private String supplier ;
    private String siteCode ;
    private String project ;
    private String routingTempUsed ;
    private Long routingTempRev ;
    private String planner ;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateReleasedFrom ;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateReleasedTo ;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompletionScheduledFrom ;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompletionScheduledTo ;
    private String workOrderStatus ;
    private String priority ;
    private String component;
    private String workShift ;
    private String engineering;
    private String manufacturing;
    private String phantom;
    private String groupNumber;
    private String nextWorkCenter;

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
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

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPrevWorkOrder() {
        return prevWorkOrder;
    }

    public void setPrevWorkOrder(String prevWorkOrder) {
        this.prevWorkOrder = prevWorkOrder;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getToolNumber() {
        return toolNumber;
    }

    public void setToolNumber(String toolNumber) {
        this.toolNumber = toolNumber;
    }

    public Long getSequenceNumber() {
        return sequenceNumber;
    }

    public void setSequenceNumber(Long sequenceNumber) {
        this.sequenceNumber = sequenceNumber;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public Long getQueueHours() {
        return queueHours;
    }

    public void setQueueHours(Long queueHours) {
        this.queueHours = queueHours;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getInspectionPartRevision() {
        return inspectionPartRevision;
    }

    public void setInspectionPartRevision(String inspectionPartRevision) {
        this.inspectionPartRevision = inspectionPartRevision;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public String getInspection() {
        return inspection;
    }

    public void setInspection(String inspection) {
        this.inspection = inspection;
    }

    public String getManuf() {
        return manuf;
    }

    public void setManuf(String manuf) {
        this.manuf = manuf;
    }

    public String getOsp() {
        return osp;
    }

    public void setOsp(String osp) {
        this.osp = osp;
    }

    public String getNextOperationCode() {
        return nextOperationCode;
    }

    public void setNextOperationCode(String nextOperationCode) {
        this.nextOperationCode = nextOperationCode;
    }

    public Long getNextOperationStepOrder() {
        return nextOperationStepOrder;
    }

    public void setNextOperationStepOrder(Long nextOperationStepOrder) {
        this.nextOperationStepOrder = nextOperationStepOrder;
    }

    public Long getNextOperationSubStepOrder() {
        return nextOperationSubStepOrder;
    }

    public void setNextOperationSubStepOrder(Long nextOperationSubStepOrder) {
        this.nextOperationSubStepOrder = nextOperationSubStepOrder;
    }

    public Date getDateOfOperationFrom() {
        return dateOfOperationFrom;
    }

    public void setDateOfOperationFrom(Date dateOfOperationFrom) {
        this.dateOfOperationFrom = dateOfOperationFrom;
    }

    public Date getDateOfOperationTo() {
        return dateOfOperationTo;
    }

    public void setDateOfOperationTo(Date dateOfOperationTo) {
        this.dateOfOperationTo = dateOfOperationTo;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getOperatorResponsible() {
        return operatorResponsible;
    }

    public void setOperatorResponsible(String operatorResponsible) {
        this.operatorResponsible = operatorResponsible;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getReferenceDesignator() {
        return referenceDesignator;
    }

    public void setReferenceDesignator(String referenceDesignator) {
        this.referenceDesignator = referenceDesignator;
    }

    public Long getDefectQuantity() {
        return defectQuantity;
    }

    public void setDefectQuantity(Long defectQuantity) {
        this.defectQuantity = defectQuantity;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getRoutingTempUsed() {
        return routingTempUsed;
    }

    public void setRoutingTempUsed(String routingTempUsed) {
        this.routingTempUsed = routingTempUsed;
    }

    public Long getRoutingTempRev() {
        return routingTempRev;
    }

    public void setRoutingTempRev(Long routingTempRev) {
        this.routingTempRev = routingTempRev;
    }

    public String getPlanner() {
        return planner;
    }

    public void setPlanner(String planner) {
        this.planner = planner;
    }

    public Date getDateReleasedFrom() {
        return dateReleasedFrom;
    }

    public void setDateReleasedFrom(Date dateReleasedFrom) {
        this.dateReleasedFrom = dateReleasedFrom;
    }

    public Date getDateReleasedTo() {
        return dateReleasedTo;
    }

    public void setDateReleasedTo(Date dateReleasedTo) {
        this.dateReleasedTo = dateReleasedTo;
    }

    public Date getDateCompletionScheduledFrom() {
        return dateCompletionScheduledFrom;
    }

    public void setDateCompletionScheduledFrom(Date dateCompletionScheduledFrom) {
        this.dateCompletionScheduledFrom = dateCompletionScheduledFrom;
    }

    public Date getDateCompletionScheduledTo() {
        return dateCompletionScheduledTo;
    }

    public void setDateCompletionScheduledTo(Date dateCompletionScheduledTo) {
        this.dateCompletionScheduledTo = dateCompletionScheduledTo;
    }

    public String getWorkOrderStatus() {
        return workOrderStatus;
    }

    public void setWorkOrderStatus(String workOrderStatus) {
        this.workOrderStatus = workOrderStatus;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getComponent() {
        return component;
    }

    public void setComponent(String component) {
        this.component = component;
    }

    public String getWorkShift() {
        return workShift;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public String getEngineering() {
        return engineering;
    }

    public void setEngineering(String engineering) {
        this.engineering = engineering;
    }

    public String getManufacturing() {
        return manufacturing;
    }

    public void setManufacturing(String manufacturing) {
        this.manufacturing = manufacturing;
    }

    public String getPhantom() {
        return phantom;
    }

    public void setPhantom(String phantom) {
        this.phantom = phantom;
    }

    public String getGroupNumber() {
        return groupNumber;
    }

    public void setGroupNumber(String groupNumber) {
        this.groupNumber = groupNumber;
    }

    public String getNextWorkCenter() {
        return nextWorkCenter;
    }

    public void setNextWorkCenter(String nextWorkCenter) {
        this.nextWorkCenter = nextWorkCenter;
    }
}
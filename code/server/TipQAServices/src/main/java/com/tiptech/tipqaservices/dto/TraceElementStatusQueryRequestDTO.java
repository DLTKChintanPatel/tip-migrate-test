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
public class TraceElementStatusQueryRequestDTO extends BaseRequestDTO{
    private String serialNumber;
    private String heatCode;
    private String dateCode;
    private String lotCode;
    private String traceCode;
    private String partNumber;
    private String partRevision;
    private String workOrder;
    private String lastOperation;
    private Long stepOrder;
    private Long subStepOrder;
    private String insp;
    private String manuf;
    private String osp;
    private Long nextOpStepOrder;
    private Long nextOpSubStepOrder;
    private String passOrFail;
    private String nextOperation;
    private String factoryCode;
    private String locationCode;
    private String operator;
    private String workCenter;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfOperationFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfOperationTo;
    private String engineering;
    private String manufacturing;
    private String phatom;
    private String priority;
    private String workOrderStatus;
    private String project;
    private String routeTempUsed;
    private Long routeTempRev;
    private String planner;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateReleasedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateReleasedTo;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompSchedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompSchedTo;
    private String nextWorkCenter;

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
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

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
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

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getLastOperation() {
        return lastOperation;
    }

    public void setLastOperation(String lastOperation) {
        this.lastOperation = lastOperation;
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

    public String getInsp() {
        return insp;
    }

    public void setInsp(String insp) {
        this.insp = insp;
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

    public Long getNextOpStepOrder() {
        return nextOpStepOrder;
    }

    public void setNextOpStepOrder(Long nextOpStepOrder) {
        this.nextOpStepOrder = nextOpStepOrder;
    }

    public Long getNextOpSubStepOrder() {
        return nextOpSubStepOrder;
    }

    public void setNextOpSubStepOrder(Long nextOpSubStepOrder) {
        this.nextOpSubStepOrder = nextOpSubStepOrder;
    }

    public String getPassOrFail() {
        return passOrFail;
    }

    public void setPassOrFail(String passOrFail) {
        this.passOrFail = passOrFail;
    }

    public String getNextOperation() {
        return nextOperation;
    }

    public void setNextOperation(String nextOperation) {
        this.nextOperation = nextOperation;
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

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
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

    public String getPhatom() {
        return phatom;
    }

    public void setPhatom(String phatom) {
        this.phatom = phatom;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getWorkOrderStatus() {
        return workOrderStatus;
    }

    public void setWorkOrderStatus(String workOrderStatus) {
        this.workOrderStatus = workOrderStatus;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getRouteTempUsed() {
        return routeTempUsed;
    }

    public void setRouteTempUsed(String routeTempUsed) {
        this.routeTempUsed = routeTempUsed;
    }

    public Long getRouteTempRev() {
        return routeTempRev;
    }

    public void setRouteTempRev(Long routeTempRev) {
        this.routeTempRev = routeTempRev;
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

    public Date getDateCompSchedFrom() {
        return dateCompSchedFrom;
    }

    public void setDateCompSchedFrom(Date dateCompSchedFrom) {
        this.dateCompSchedFrom = dateCompSchedFrom;
    }

    public Date getDateCompSchedTo() {
        return dateCompSchedTo;
    }

    public void setDateCompSchedTo(Date dateCompSchedTo) {
        this.dateCompSchedTo = dateCompSchedTo;
    }

    public String getNextWorkCenter() {
        return nextWorkCenter;
    }

    public void setNextWorkCenter(String nextWorkCenter) {
        this.nextWorkCenter = nextWorkCenter;
    }
}

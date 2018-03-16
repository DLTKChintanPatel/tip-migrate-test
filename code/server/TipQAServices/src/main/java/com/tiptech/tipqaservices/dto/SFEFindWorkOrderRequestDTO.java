/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Paul
 */
public class SFEFindWorkOrderRequestDTO {

    private String workOrder;
    private String partNumber;
    private String serialnum;
    private String partRevision;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date adddate;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date jobdate;
    private String project;
    private String contract;
    private String priority;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date schCompleteDate;
    private String workOrderType;
    private String acctClassCode;
    private BigDecimal orderQty;
    private String routeReleased;
    private String workOrderStatus;
    private String planner;
    private String subjobNum;
    private String customerId;
    private Long woPriority;
    private BigDecimal woOffset;
    private String workSupervisor;
    private String templateRouteCodeUsed;
    private Long templateRouteRevUsed;
    private String routeType;

    public SFEFindWorkOrderRequestDTO () {
    }

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
    }

    public String getPartNumber () {
        return partNumber;
    }

    public void setPartNumber ( String partNumber ) {
        this.partNumber = partNumber;
    }

    public String getSerialnum () {
        return serialnum;
    }

    public void setSerialnum ( String serialnum ) {
        this.serialnum = serialnum;
    }

    public String getPartRevision () {
        return partRevision;
    }

    public void setPartRevision ( String partRevision ) {
        this.partRevision = partRevision;
    }

    public Date getAdddate () {
        return adddate;
    }

    public void setAdddate ( Date adddate ) {
        this.adddate = adddate;
    }

    public Date getJobdate () {
        return jobdate;
    }

    public void setJobdate ( Date jobdate ) {
        this.jobdate = jobdate;
    }

    public String getProject () {
        return project;
    }

    public void setProject ( String project ) {
        this.project = project;
    }

    public String getContract () {
        return contract;
    }

    public void setContract ( String contract ) {
        this.contract = contract;
    }

    public String getPriority () {
        return priority;
    }

    public void setPriority ( String priority ) {
        this.priority = priority;
    }

    public Date getSchCompleteDate () {
        return schCompleteDate;
    }

    public void setSchCompleteDate ( Date schCompleteDate ) {
        this.schCompleteDate = schCompleteDate;
    }

    public String getWorkOrderType () {
        return workOrderType;
    }

    public void setWorkOrderType ( String workOrderType ) {
        this.workOrderType = workOrderType;
    }

    public String getAcctClassCode () {
        return acctClassCode;
    }

    public void setAcctClassCode ( String acctClassCode ) {
        this.acctClassCode = acctClassCode;
    }

    public BigDecimal getOrderQty () {
        return orderQty;
    }

    public void setOrderQty ( BigDecimal orderQty ) {
        this.orderQty = orderQty;
    }

    public String getRouteReleased () {
        return routeReleased;
    }

    public void setRouteReleased ( String routeReleased ) {
        this.routeReleased = routeReleased;
    }

    public String getWorkOrderStatus () {
        return workOrderStatus;
    }

    public void setWorkOrderStatus ( String workOrderStatus ) {
        this.workOrderStatus = workOrderStatus;
    }

    public String getPlanner () {
        return planner;
    }

    public void setPlanner ( String planner ) {
        this.planner = planner;
    }

    public String getSubjobNum () {
        return subjobNum;
    }

    public void setSubjobNum ( String subjobNum ) {
        this.subjobNum = subjobNum;
    }

    public String getCustomerId () {
        return customerId;
    }

    public void setCustomerId ( String customerId ) {
        this.customerId = customerId;
    }

    public Long getWoPriority () {
        return woPriority;
    }

    public void setWoPriority ( Long woPriority ) {
        this.woPriority = woPriority;
    }

    public BigDecimal getWoOffset () {
        return woOffset;
    }

    public void setWoOffset ( BigDecimal woOffset ) {
        this.woOffset = woOffset;
    }

    public String getWorkSupervisor () {
        return workSupervisor;
    }

    public void setWorkSupervisor ( String workSupervisor ) {
        this.workSupervisor = workSupervisor;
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

    public String getRouteType () {
        return routeType;
    }

    public void setRouteType ( String routeType ) {
        this.routeType = routeType;
    }

}

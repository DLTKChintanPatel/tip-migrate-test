// LINT_TAG 26527B084348A4E1BDEB557027D9A4F026607C7C3D49B4A417580A06B0F6DBCD
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class GtConsumableUse extends DomainBase {
    private long gtConsumableUsePk;
    private String itemNumber;
    private String stockRoom;
    private String gtype;
    private String outEmployee;
    private Long outQty;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date outDate;
    private String inEmployee;
    private Long inQty;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date inDate;
    private Long consumeMtsn;
    private String workOrder;
    private String location;
    private String project;
    private String consumableStatus;
    private long consUseSn;
    private String unitOfMeasure;
    private String issuedToLocation;
    private String businessUnit;
    private String contract;

    public long getGtConsumableUsePk() {
        return gtConsumableUsePk;
    }

    public void setGtConsumableUsePk(long gtConsumableUsePk) {
        this.gtConsumableUsePk = gtConsumableUsePk;
    }

    public String getItemNumber() {
        return itemNumber;
    }

    public void setItemNumber(String itemNumber) {
        this.itemNumber = itemNumber;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getOutEmployee() {
        return outEmployee;
    }

    public void setOutEmployee(String outEmployee) {
        this.outEmployee = outEmployee;
    }

    public Long getOutQty() {
        return outQty;
    }

    public void setOutQty(Long outQty) {
        this.outQty = outQty;
    }

    public Date getOutDate() {
        return outDate;
    }

    public void setOutDate(Date outDate) {
        this.outDate = outDate;
    }

    public String getInEmployee() {
        return inEmployee;
    }

    public void setInEmployee(String inEmployee) {
        this.inEmployee = inEmployee;
    }

    public Long getInQty() {
        return inQty;
    }

    public void setInQty(Long inQty) {
        this.inQty = inQty;
    }

    public Date getInDate() {
        return inDate;
    }

    public void setInDate(Date inDate) {
        this.inDate = inDate;
    }

    public Long getConsumeMtsn() {
        return consumeMtsn;
    }

    public void setConsumeMtsn(Long consumeMtsn) {
        this.consumeMtsn = consumeMtsn;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getConsumableStatus() {
        return consumableStatus;
    }

    public void setConsumableStatus(String consumableStatus) {
        this.consumableStatus = consumableStatus;
    }

    public long getConsUseSn() {
        return consUseSn;
    }

    public void setConsUseSn(long consUseSn) {
        this.consUseSn = consUseSn;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getIssuedToLocation() {
        return issuedToLocation;
    }

    public void setIssuedToLocation(String issuedToLocation) {
        this.issuedToLocation = issuedToLocation;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }
}

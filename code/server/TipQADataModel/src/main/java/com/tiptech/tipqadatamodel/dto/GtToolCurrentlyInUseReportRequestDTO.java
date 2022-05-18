// LINT_TAG AB5C1F9114BCAE29F58D5B295D4BE79B8DE523D3473F66840F1F185BA35BE507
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
import java.util.Date;


public class GtToolCurrentlyInUseReportRequestDTO extends BaseRequestDTO{
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateTakenFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateTakenTo;
    private String toolNum;
    private String stockRoomLocation;
    private String employee;
    private String shipperNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateDueFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateDueTo;
    private String factoryCode;
    private String workCenter;
    private String siteCode;
    private String supplier;
    private String locationCode;
    private String gtype;
    private String stockRoom;
    private String transaction;
    private String groupByFactoryCode;
    private String showQuery;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shipperDocFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date shipperDocTo;
    private boolean isReportTypePDF;

    public Date getDateTakenFrom() {
        return dateTakenFrom;
    }

    public void setDateTakenFrom(Date dateTakenFrom) {
        this.dateTakenFrom = dateTakenFrom;
    }

    public Date getDateTakenTo() {
        return dateTakenTo;
    }

    public void setDateTakenTo(Date dateTakenTo) {
        this.dateTakenTo = dateTakenTo;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getStockRoomLocation() {
        return stockRoomLocation;
    }

    public void setStockRoomLocation(String stockRoomLocation) {
        this.stockRoomLocation = stockRoomLocation;
    }

    public String getEmployee() {
        return employee;
    }

    public void setEmployee(String employee) {
        this.employee = employee;
    }

    public String getShipperNumber() {
        return shipperNumber;
    }

    public void setShipperNumber(String shipperNumber) {
        this.shipperNumber = shipperNumber;
    }
    
    public Date getDateDueFrom() {
        return dateDueFrom;
    }

    public void setDateDueFrom(Date dateDueFrom) {
        this.dateDueFrom = dateDueFrom;
    }

    public Date getDateDueTo() {
        return dateDueTo;
    }

    public void setDateDueTo(Date dateDueTo) {
        this.dateDueTo = dateDueTo;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getTransaction() {
        return transaction;
    }

    public void setTransaction(String transaction) {
        this.transaction = transaction;
    }

    public String getGroupByFactoryCode() {
        return groupByFactoryCode;
    }

    public void setGroupByFactoryCode(String groupByFactoryCode) {
        this.groupByFactoryCode = groupByFactoryCode;
    }

    public String getShowQuery() {
        return showQuery;
    }

    public void setShowQuery(String showQuery) {
        this.showQuery = showQuery;
    }
    
    public Date getShipperDocFrom() {
        return shipperDocFrom;
    }

    public void setShipperDocFrom(Date shipperDocFrom) {
        this.shipperDocFrom = shipperDocFrom;
    }
    
    public Date getShipperDocTo() {
        return shipperDocTo;
    }

    public void setShipperDocTo(Date shipperDocTo) {
        this.shipperDocTo = shipperDocTo;
    }
    public boolean isIsReportTypePDF() { return isReportTypePDF; }

    public void setReportTypePDF(boolean reportTypePDF) { isReportTypePDF = reportTypePDF; }
}

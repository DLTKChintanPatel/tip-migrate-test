// LINT_TAG 784421283076FA94D7D74ACCF222B9AA760EE782E9DAC5B131DEFF0622AE248D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;


public class ToolCurrentlyInUseSubSubReportDTO {
    private String assetDesc;
    private String assetNumber;
    private String stockRoom;
    private String stockRoomLocation;
    private String issueToLocationCode;
    private String workOrder;
    private Date dateTaken;
    private String employee;
    private String shipperNumber;
    private Date dateShipperDoc;
    private Long inQty;
    private Long outQty;
    private String outAssetType;
    private String inAssetType;
    private String inEmployee;
    private String outEmployee;
    private String inStockRoom;
    private String outStockRoom;
    private String inStockRoomLocation;
    private String outStockRoomLocation;
    private Date inDateTaken;
    private Date outDateTaken;

    public ToolCurrentlyInUseSubSubReportDTO(String assetNumber, String assetDesc, String stockRoom, String stockRoomLocation, String issueToLocationCode, String workOrder, Date dateTaken) {
        this.assetDesc = assetDesc;
        this.assetNumber = assetNumber;
        this.stockRoom = stockRoom;
        this.stockRoomLocation = stockRoomLocation;
        this.issueToLocationCode = issueToLocationCode;
        this.workOrder = workOrder;
        this.dateTaken = dateTaken;
    }

    public ToolCurrentlyInUseSubSubReportDTO() {
    }
    
    public String getAssetDesc() {
        return assetDesc;
    }

    public void setAssetDesc(String assetDesc) {
        this.assetDesc = assetDesc;
    }

    public String getAssetNumber() {
        return assetNumber;
    }

    public void setAssetNumber(String assetNumber) {
        this.assetNumber = assetNumber;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getStockRoomLocation() {
        return stockRoomLocation;
    }

    public void setStockRoomLocation(String stockRoomLocation) {
        this.stockRoomLocation = stockRoomLocation;
    }

    public String getIssueToLocationCode() {
        return issueToLocationCode;
    }

    public void setIssueToLocationCode(String issueToLocationCode) {
        this.issueToLocationCode = issueToLocationCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Date getDateTaken() {
        return dateTaken;
    }

    public void setDateTaken(Date dateTaken) {
        this.dateTaken = dateTaken;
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

    public Date getDateShipperDoc() {
        return dateShipperDoc;
    }

    public void setDateShipperDoc(Date dateShipperDoc) {
        this.dateShipperDoc = dateShipperDoc;
    }

    public Long getInQty() {
        return inQty;
    }

    public void setInQty(Long inQty) {
        this.inQty = inQty;
    }

    public Long getOutQty() {
        return outQty;
    }

    public void setOutQty(Long outQty) {
        this.outQty = outQty;
    }

    public String getOutAssetType() {
        return outAssetType;
    }

    public void setOutAssetType(String outAssetType) {
        this.outAssetType = outAssetType;
    }

    public String getInAssetType() {
        return inAssetType;
    }

    public void setInAssetType(String inAssetType) {
        this.inAssetType = inAssetType;
    }

    public String getInEmployee() {
        return inEmployee;
    }

    public void setInEmployee(String inEmployee) {
        this.inEmployee = inEmployee;
    }

    public String getOutEmployee() {
        return outEmployee;
    }

    public void setOutEmployee(String outEmployee) {
        this.outEmployee = outEmployee;
    }

    public String getInStockRoom() {
        return inStockRoom;
    }

    public void setInStockRoom(String inStockRoom) {
        this.inStockRoom = inStockRoom;
    }

    public String getOutStockRoom() {
        return outStockRoom;
    }

    public void setOutStockRoom(String outStockRoom) {
        this.outStockRoom = outStockRoom;
    }

    public String getInStockRoomLocation() {
        return inStockRoomLocation;
    }

    public void setInStockRoomLocation(String inStockRoomLocation) {
        this.inStockRoomLocation = inStockRoomLocation;
    }

    public String getOutStockRoomLocation() {
        return outStockRoomLocation;
    }

    public void setOutStockRoomLocation(String outStockRoomLocation) {
        this.outStockRoomLocation = outStockRoomLocation;
    }

    public Date getInDateTaken() {
        return inDateTaken;
    }

    public void setInDateTaken(Date inDateTaken) {
        this.inDateTaken = inDateTaken;
    }

    public Date getOutDateTaken() {
        return outDateTaken;
    }

    public void setOutDateTaken(Date outDateTaken) {
        this.outDateTaken = outDateTaken;
    }
}

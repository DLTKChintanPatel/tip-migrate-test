// LINT_TAG ADBAD95EF2EB84CCFFB4137E77D8E2B1C18CF753B8E9AFCB7C7893DEF6596DEF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class AssetHistoryResult {
    
    private String gType;
    private String toolNum;
    private String toolNumDesc;
    private String outEmployee;
    private String issuedToLocation;
    private String inEmployee;
    private String businessUnit;
    private Date outDate;
    private Date inDate;
    private Date dueDate;
    private String workCenter;
    private String workOrder;
    private String factoryCode;
    private String outLocation;
    private String inLocation;
    private String inStockRoom;
    private String outStockRoom;
    private String firstName;
    private String lastName;
    private String vNumber;
    private String siteCode;
    private String vName;
    private String shipperNumber;
    private Date shipperDate;
    private String outQty;
    private String inQty;
    private String outToolType;
    private String inToolType;
    private String toolNumDescription;
    private String query;

    public AssetHistoryResult() {
    }

    public AssetHistoryResult(String gType, String toolNum, String toolNumDesc, String outEmployee, String issuedToLocation, String inEmployee, String businessUnit, Date outDate, Date dueDate, String workCenter, String workOrder, String factoryCode, String outLocation, String inLocation, String inStockRoom, String outStockRoom, String firstName, String lastName, Date inDate) {
        this.gType = gType;
        this.toolNum = toolNum;
        this.toolNumDesc = toolNumDesc;
        this.outEmployee = outEmployee;
        this.issuedToLocation = issuedToLocation;
        this.inEmployee = inEmployee;
        this.businessUnit = businessUnit;
        this.outDate = outDate;
        this.inDate = inDate;
        this.dueDate = dueDate;
        this.workCenter = workCenter;
        this.workOrder = workOrder;
        this.factoryCode = factoryCode;
        this.outLocation = outLocation;
        this.inLocation = inLocation;
        this.inStockRoom = inStockRoom;
        this.outStockRoom = outStockRoom;
        this.firstName = firstName;
        this.lastName = lastName;
        this.toolNumDescription = toolNum +"\n\n"+toolNumDesc;
    }

    public AssetHistoryResult(String gType, String toolNum, String toolNumDesc, String outEmployee, String inEmployee, String businessUnit, Date outDate, Date inDate, Date dueDate, String outLocation, String inLocation, String inStockRoom, String outStockRoom, String vNumber, String siteCode, String vName, String shipperNumber, Date shipperDate) {
        this.gType = gType;
        this.toolNum = toolNum;
        this.toolNumDesc = toolNumDesc;
        this.outEmployee = outEmployee;
        this.inEmployee = inEmployee;
        this.businessUnit = businessUnit;
        this.outDate = outDate;
        this.inDate = inDate;
        this.dueDate = dueDate;
        this.outLocation = outLocation;
        this.inLocation = inLocation;
        this.inStockRoom = inStockRoom;
        this.outStockRoom = outStockRoom;
        this.vNumber = vNumber;
        this.siteCode = siteCode;
        this.vName = vName;
        this.shipperNumber = shipperNumber;
        this.shipperDate = shipperDate;
        this.toolNumDescription = toolNum +"\n"+toolNumDesc;
    }

    public AssetHistoryResult(String gType, String toolNum, String toolNumDesc, String outEmployee, String inEmployee, String businessUnit, Date outDate, Date inDate, String outLocation, String inLocation, String inStockRoom, String outStockRoom, String outQty, String inQty, String outToolType, String inToolType) {
        this.gType = gType;
        this.toolNum = toolNum;
        this.toolNumDesc = toolNumDesc;
        this.outEmployee = outEmployee;
        this.inEmployee = inEmployee;
        this.businessUnit = businessUnit;
        this.outDate = outDate;
        this.inDate = inDate;
        this.outLocation = outLocation;
        this.inLocation = inLocation;
        this.inStockRoom = inStockRoom;
        this.outStockRoom = outStockRoom;
        this.outQty = outQty;
        this.inQty = inQty;
        this.outToolType = outToolType;
        this.inToolType = inToolType;
        this.toolNumDescription = toolNum +"\n"+toolNumDesc;
    }

    public String getToolNumDescription() {
        return toolNumDescription;
    }

    public void setToolNumDescription(String toolNumDescription) {
        this.toolNumDescription = toolNumDescription;
    }

    public String getgType() {
        return gType;
    }

    public void setgType(String gType) {
        this.gType = gType;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getOutEmployee() {
        return outEmployee;
    }

    public void setOutEmployee(String outEmployee) {
        this.outEmployee = outEmployee;
    }

    public String getIssuedToLocation() {
        return issuedToLocation;
    }

    public void setIssuedToLocation(String issuedToLocation) {
        this.issuedToLocation = issuedToLocation;
    }

    public String getInEmployee() {
        return inEmployee;
    }

    public void setInEmployee(String inEmployee) {
        this.inEmployee = inEmployee;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getOutDate() {
        return outDate;
    }

    public void setOutDate(Date outDate) {
        this.outDate = outDate;
    }

    public Date getInDate() {
        return inDate;
    }

    public void setInDate(Date inDate) {
        this.inDate = inDate;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getOutLocation() {
        return outLocation;
    }

    public void setOutLocation(String outLocation) {
        this.outLocation = outLocation;
    }

    public String getInLocation() {
        return inLocation;
    }

    public void setInLocation(String inLocation) {
        this.inLocation = inLocation;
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

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getvNumber() {
        return vNumber;
    }

    public void setvNumber(String vNumber) {
        this.vNumber = vNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getvName() {
        return vName;
    }

    public void setvName(String vName) {
        this.vName = vName;
    }

    public String getShipperNumber() {
        return shipperNumber;
    }

    public void setShipperNumber(String shipperNumber) {
        this.shipperNumber = shipperNumber;
    }

    public Date getShipperDate() {
        return shipperDate;
    }

    public void setShipperDate(Date shipperDate) {
        this.shipperDate = shipperDate;
    }

    public String getOutQty() {
        return outQty;
    }

    public void setOutQty(String outQty) {
        this.outQty = outQty;
    }

    public String getInQty() {
        return inQty;
    }

    public void setInQty(String inQty) {
        this.inQty = inQty;
    }

    public String getOutToolType() {
        return outToolType;
    }

    public void setOutToolType(String outToolType) {
        this.outToolType = outToolType;
    }

    public String getInToolType() {
        return inToolType;
    }

    public void setInToolType(String inToolType) {
        this.inToolType = inToolType;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getQuery() {
        return query;
    }

    public void setQuery(String query) {
        this.query = query;
    }
}

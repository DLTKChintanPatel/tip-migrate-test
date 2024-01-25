// LINT_TAG C24F5CD4038559ECAE4F63D4A6F70F322C01FEF26FDD79478919336F0258B381
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author CSD5595
 */
public class GtVendUseRequestDTO extends BaseRequestDTO {
    
     private String toolNum;
     private String gtype;
     private String toolNumStatus;
     private String VNumber;
     private String poNumber;
     private Long lineNumber;
     private String outEmployee;
     private Date outDate;
     private String outLocation;
     private String outStockRoom;
     private String inEmployee;
     private Date inDate;
     private String inLocation;
     private String inStockRoom;
     private Date dueDate;
     private Long vendUseMtsn;
     private String businessUnit;
     private String shipperNumber;
     private Date shipperDate;
     private String supplierAuthDoc;
     private Date supplierAuthDate;
     private long vendUseSn;
     private String parentToolNum;
     private Date inDateCompleted;
     private String siteCode;
     private boolean isNew;

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getToolNumStatus() {
        return toolNumStatus;
    }

    public void setToolNumStatus(String toolNumStatus) {
        this.toolNumStatus = toolNumStatus;
    }

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getOutEmployee() {
        return outEmployee;
    }

    public void setOutEmployee(String outEmployee) {
        this.outEmployee = outEmployee;
    }

    public Date getOutDate() {
        return outDate;
    }

    public void setOutDate(Date outDate) {
        this.outDate = outDate;
    }

    public String getOutLocation() {
        return outLocation;
    }

    public void setOutLocation(String outLocation) {
        this.outLocation = outLocation;
    }

    public String getOutStockRoom() {
        return outStockRoom;
    }

    public void setOutStockRoom(String outStockRoom) {
        this.outStockRoom = outStockRoom;
    }

    public String getInEmployee() {
        return inEmployee;
    }

    public void setInEmployee(String inEmployee) {
        this.inEmployee = inEmployee;
    }

    public Date getInDate() {
        return inDate;
    }

    public void setInDate(Date inDate) {
        this.inDate = inDate;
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

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public Long getVendUseMtsn() {
        return vendUseMtsn;
    }

    public void setVendUseMtsn(Long vendUseMtsn) {
        this.vendUseMtsn = vendUseMtsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getSupplierAuthDoc() {
        return supplierAuthDoc;
    }

    public void setSupplierAuthDoc(String supplierAuthDoc) {
        this.supplierAuthDoc = supplierAuthDoc;
    }

    public Date getSupplierAuthDate() {
        return supplierAuthDate;
    }

    public void setSupplierAuthDate(Date supplierAuthDate) {
        this.supplierAuthDate = supplierAuthDate;
    }

    public long getVendUseSn() {
        return vendUseSn;
    }

    public void setVendUseSn(long vendUseSn) {
        this.vendUseSn = vendUseSn;
    }

    public String getParentToolNum() {
        return parentToolNum;
    }

    public void setParentToolNum(String parentToolNum) {
        this.parentToolNum = parentToolNum;
    }

    public Date getInDateCompleted() {
        return inDateCompleted;
    }

    public void setInDateCompleted(Date inDateCompleted) {
        this.inDateCompleted = inDateCompleted;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    
}

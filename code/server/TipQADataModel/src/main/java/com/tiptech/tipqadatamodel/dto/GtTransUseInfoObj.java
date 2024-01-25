// LINT_TAG D2CA9FC1ED41978D66E92BBBC1BFD215131777895A08228DC15FDFC4D5860B44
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

/**
 *
 * @author Dhaivat
 */
public class GtTransUseInfoObj{
    private String toolNum;
    private String gtype;
    private String stockRoom;
    private String toolNumStatus;
    private String outEmployee;
    private String businessUnit;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date outDate;
    private String toolNumDesc;
    private String partNumber;
    private String partRevision;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date calDueDate;
    private String unitOfMeasure;
    private String location;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class) 
    private Date lastCalDate;
    private String testStationNum;
    private String parentIdExpr;
    private String inToolType;
    private String inStockRoom;
    private String locationCode;

    public GtTransUseInfoObj(Object[] element) {
        this.toolNum = (String)element[0];
        this.gtype = (String)element[1];
        this.toolNumStatus = (String)element[2];
        this.outEmployee = (String)element[3];
        this.businessUnit = (String)element[17];
        this.setInToolType((String)element[19]);
        this.setInStockRoom((String)element[12]);
        this.outDate = (Date)element[4];
        this.toolNumDesc = (String)element[35]; 
        this.partNumber = (String)element[36];
        this.partRevision = (String)element[37];
        this.calDueDate = (Date)element[38];
        this.unitOfMeasure = (String)element[39];
        this.location = (String)element[40];
        this.lastCalDate = (Date)element[41];
        this.testStationNum = (String)element[42];
        this.locationCode = (String)element[48];
        this.parentIdExpr = null;
    }
    
    

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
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

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Date getLastCalDate() {
        return lastCalDate;
    }

    public void setLastCalDate(Date lastCalDate) {
        this.lastCalDate = lastCalDate;
    }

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

    public String getOutEmployee() {
        return outEmployee;
    }

    public void setOutEmployee(String outEmployee) {
        this.outEmployee = outEmployee;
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

    public String getParentIdExpr() {
        return parentIdExpr;
    }

    public void setParentIdExpr(String parentIdExpr) {
        this.parentIdExpr = parentIdExpr;
    }

    public String getTestStationNum() {
        return testStationNum;
    }

    public void setTestStationNum(String testStationNum) {
        this.testStationNum = testStationNum;
    }


    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getInToolType() {
        return inToolType;
    }

    public void setInToolType(String inToolType) {
        this.inToolType = inToolType;
    }

    public String getInStockRoom() {
        return inStockRoom;
    }

    public void setInStockRoom(String inStockRoom) {
        this.inStockRoom = inStockRoom;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }
}

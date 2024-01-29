// LINT_TAG 61014B71E93B614950141A0AE3882E78D10B83E6724376676F088DA0802295A0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rs
 */
public class assetInventoryDTO {
    private String updatedRecord;
    private String toolNum;
    private Long toolNumRev;
    private String gtStatusCode;
    private String VNumber;
    private String location;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date invDate;
    private String invRefDoc;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date invRefDocDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date invPostDate;
    private String testStationNum;
    private String toolNumDesc;
    private String locationCode;
    private String businessUnit;
    private String stockRoom;
    private String gtype;
    private String invLastAccounted;
    private String toolNumStatus;
    private String outEmployee;
    private String vNumberInv;
    private String siteCode;

    public assetInventoryDTO() {
    }
    
    public assetInventoryDTO(Object[] element, String toolOption) {
        this.updatedRecord = "T"; 
        this.toolNum = (String)element[1];
        this.toolNumRev = ((BigDecimal)element[2]).longValue();
        this.gtStatusCode = (String)element[3];
        this.VNumber = (String)element[4];
        this.location = (String)element[5];
        this.invRefDoc = (String)element[6];
        this.invPostDate = (Date)element[7];
        this.invRefDocDate = (Date)element[8];
        this.invDate = (Date)element[9];
        this.testStationNum = (String)element[10];
        this.toolNumDesc = (String)element[11];
        this.locationCode = (String)element[12];
        this.businessUnit = (String)element[13];
        this.stockRoom = (String)element[14];
        this.gtype = (String)element[15];
        this.invLastAccounted = (String)element[16];
        if(("E").equals(toolOption)){
            this.toolNumStatus = (String)element[17];
            this.outEmployee = (String)element[18];
        }
        if(("S").equals(toolOption)){
            this.vNumberInv = (String)element[17];
            this.toolNumStatus = (String)element[18];
            this.outEmployee = (String)element[19];
            this.siteCode = (String)element[20];
        }
    }

    public String getvNumberInv() {
        return vNumberInv;
    }

    public void setvNumberInv(String vNumberInv) {
        this.vNumberInv = vNumberInv;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getUpdatedRecord() {
        return updatedRecord;
    }

    public void setUpdatedRecord(String updatedRecord) {
        this.updatedRecord = updatedRecord;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public Long getToolNumRev() {
        return toolNumRev;
    }

    public void setToolNumRev(Long toolNumRev) {
        this.toolNumRev = toolNumRev;
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public String getVNumber() {
        return VNumber;
    }

    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Date getInvDate() {
        return invDate;
    }

    public void setInvDate(Date invDate) {
        this.invDate = invDate;
    }

    public String getInvRefDoc() {
        return invRefDoc;
    }

    public void setInvRefDoc(String invRefDoc) {
        this.invRefDoc = invRefDoc;
    }

    public Date getInvRefDocDate() {
        return invRefDocDate;
    }

    public void setInvRefDocDate(Date invRefDocDate) {
        this.invRefDocDate = invRefDocDate;
    }

    public Date getInvPostDate() {
        return invPostDate;
    }

    public void setInvPostDate(Date invPostDate) {
        this.invPostDate = invPostDate;
    }

    public String getTestStationNum() {
        return testStationNum;
    }

    public void setTestStationNum(String testStationNum) {
        this.testStationNum = testStationNum;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getInvLastAccounted() {
        return invLastAccounted;
    }

    public void setInvLastAccounted(String invLastAccounted) {
        this.invLastAccounted = invLastAccounted;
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
}

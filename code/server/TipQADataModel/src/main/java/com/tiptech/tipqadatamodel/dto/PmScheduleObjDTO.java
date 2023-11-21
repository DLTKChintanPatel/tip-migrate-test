// LINT_TAG 7F16E85A6200B3DC38CC23AA66851DD96DF16359C394E722DDB5313046DFABBF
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

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rs
 */
public class PmScheduleObjDTO {
    private Long count;
    private String gType;
    private String pmType;
    private String stockRoom;
    private String toolNum;
    private String category;
    private String location;
    private String businessUnit;
    private String locationCode;
    private String locationCmnts;
    private String toolNumDesc;
    private String commRefNum;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date pmDueDate;
    private String maintainedIntOrExt;
    private String gtStatusCode;
    private String statusCodeLogin;
    private String intervalType;
    private Long pmFrequancy;
    private BigDecimal pmIntervalFrequancy;
    private String masterStatus;
    private String pmStatus;
    private String locationDesc;
    private String workCenter;
    private String statCodeLoginFullName;
    private String preventToolsFromReport;

    public PmScheduleObjDTO() {
    }
    
    public PmScheduleObjDTO(Object item[]) {
        this.count = ((Number)1).longValue();
        this.gType = (String)item[1];
        this.pmType = (String)item[2];
        this.stockRoom = (String)item[3];
        this.toolNum = (String)item[4];
        this.category = (String)item[5];
        this.location = (String)item[6];
        this.businessUnit = (String)item[7];
        this.locationCode = (String)item[8];
        this.toolNumDesc = (String)item[9];
        this.commRefNum = (String)item[10];
        this.pmDueDate = (Date)item[11];
        this.maintainedIntOrExt = (String)item[12];
        this.gtStatusCode = (String)item[13];
        this.statusCodeLogin = (String)item[14];
        this.intervalType = (String)item[15];
        this.pmFrequancy = item[16] != null ? ((BigDecimal)item[16]).longValue() : null;
        this.pmIntervalFrequancy = (BigDecimal)item[17];
        this.masterStatus = (String)item[18];
        this.pmStatus = (String)item[19];
        this.locationDesc = (String)item[20];
        this.workCenter = (String)item[21];
        this.statCodeLoginFullName = (String)item[22];
        this.preventToolsFromReport = (String)item[23];
        this.locationCmnts = (String)item[24];
    }

    public PmScheduleObjDTO(Long count, String gType, String pmType, String stockRoom, String toolNum, String category, String location, String businessUnit, String locationCode, String toolNumDesc, String commRefNum, Date pmDueDate, String maintainedIntOrExt, String gtStatusCode, String statusCodeLogin, String intervalType, Long pmFrequancy, BigDecimal pmIntervalFrequancy, String masterStatus, String pmStatus, String locationDesc, String workCenter, String statCodeLoginFullName, String preventToolsFromReport) {
        this.count = count;
        this.gType = gType;
        this.pmType = pmType;
        this.stockRoom = stockRoom;
        this.toolNum = toolNum;
        this.category = category;
        this.location = location;
        this.businessUnit = businessUnit;
        this.locationCode = locationCode;
        this.toolNumDesc = toolNumDesc;
        this.commRefNum = commRefNum;
        this.pmDueDate = pmDueDate;
        this.maintainedIntOrExt = maintainedIntOrExt;
        this.gtStatusCode = gtStatusCode;
        this.statusCodeLogin = statusCodeLogin;
        this.intervalType = intervalType;
        this.pmFrequancy = pmFrequancy;
        this.pmIntervalFrequancy = pmIntervalFrequancy;
        this.masterStatus = masterStatus;
        this.pmStatus = pmStatus;
        this.locationDesc = locationDesc;
        this.workCenter = workCenter;
        this.statCodeLoginFullName = statCodeLoginFullName;
        this.preventToolsFromReport = preventToolsFromReport;
    }

    public Long getCount() {
        return count;
    }

    public void setCount(Long count) {
        this.count = count;
    }

    public String getgType() {
        return gType;
    }

    public void setgType(String gType) {
        this.gType = gType;
    }

    public String getPmType() {
        return pmType;
    }

    public void setPmType(String pmType) {
        this.pmType = pmType;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getLocationCmnts() { return locationCmnts; }

    public void setLocationCmnts(String locationCmnts) { this.locationCmnts = locationCmnts; }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public Date getPmDueDate() {
        return pmDueDate;
    }

    public void setPmDueDate(Date pmDueDate) {
        this.pmDueDate = pmDueDate;
    }

    public String getMaintainedIntOrExt() {
        return maintainedIntOrExt;
    }

    public void setMaintainedIntOrExt(String maintainedIntOrExt) {
        this.maintainedIntOrExt = maintainedIntOrExt;
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public String getStatusCodeLogin() {
        return statusCodeLogin;
    }

    public void setStatusCodeLogin(String statusCodeLogin) {
        this.statusCodeLogin = statusCodeLogin;
    }

    public String getIntervalType() {
        return intervalType;
    }

    public void setIntervalType(String intervalType) {
        this.intervalType = intervalType;
    }

    public Long getPmFrequancy() {
        return pmFrequancy;
    }

    public void setPmFrequancy(Long pmFrequancy) {
        this.pmFrequancy = pmFrequancy;
    }

    public BigDecimal getPmIntervalFrequancy() {
        return pmIntervalFrequancy;
    }

    public void setPmIntervalFrequancy(BigDecimal pmIntervalFrequancy) {
        this.pmIntervalFrequancy = pmIntervalFrequancy;
    }

    public String getMasterStatus() {
        return masterStatus;
    }

    public void setMasterStatus(String masterStatus) {
        this.masterStatus = masterStatus;
    }

    public String getPmStatus() {
        return pmStatus;
    }

    public void setPmStatus(String pmStatus) {
        this.pmStatus = pmStatus;
    }

    public String getLocationDesc() {
        return locationDesc;
    }

    public void setLocationDesc(String locationDesc) {
        this.locationDesc = locationDesc;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getStatCodeLoginFullName() {
        return statCodeLoginFullName;
    }

    public void setStatCodeLoginFullName(String statCodeLoginFullName) {
        this.statCodeLoginFullName = statCodeLoginFullName;
    }

    public String getPreventToolsFromReport() {
        return preventToolsFromReport;
    }

    public void setPreventToolsFromReport(String preventToolsFromReport) {
        this.preventToolsFromReport = preventToolsFromReport;
    }
}

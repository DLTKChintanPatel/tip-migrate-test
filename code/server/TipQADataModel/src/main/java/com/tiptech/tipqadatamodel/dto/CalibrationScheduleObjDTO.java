// LINT_TAG 99A70AA56D5D56B6383EC353B9540105FE037FEB77E71453826FEE64D8FB2999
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
 * @author rs
 */
public class CalibrationScheduleObjDTO {
    private Long count;
    private String gType;
    private String stockRoom;
    private String toolNum;
    private String category;
    private String location;
    private String businessUnit;
    private String locationCode;
    private String locationCmnts;
    private String toolNumDesc;
    private Long frequency;
    private String commRefNum;
    private String technician;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date calDueDate;
    private Long calUses;
    private String calIntOrExt;
    private String calStandard;
    private String gtStatusCode;
    private String statusCodeLogin;
    private String calSatus;
    private String locationDesc;
    private String workCenter;
    private String groupBy;
    private String groupByDesc;
    private String statCodeLoginFullName;
    private String preventToolsFromReport;

    public CalibrationScheduleObjDTO() {
    }
    
    public CalibrationScheduleObjDTO(Object item[]) {
        this.count = ((Number)1).longValue();
        this.gType = (String) item[1];
        this.stockRoom = (String) item[2];
        this.toolNum = (String) item[3];
        this.category = (String) item[4];
        this.location = (String) item[5];
        this.businessUnit = (String) item[6];
        this.locationCode = (String) item[7];
        this.toolNumDesc = (String) item[8];
        this.frequency = (item[9] != null) ? ((Number)item[9]).longValue() : null;
        this.commRefNum = (String) item[10];
        this.technician = (String) item[11];
        this.calDueDate = (Date) item[12];
        this.calUses = (item[13] != null) ? ((Number)item[13]).longValue() : null;
        this.calIntOrExt = (String) item[14];
        this.calStandard = (String) item[15];
        this.gtStatusCode = (String) item[16];
        this.statusCodeLogin = (String) item[17];
        this.calSatus = (String) item[18];
        this.locationDesc = (String) item[19];
        this.workCenter = (String) item[20];
        this.groupBy = (String) item[21];
        this.groupByDesc = (String) item[22];
        this.statCodeLoginFullName = (String) item[23];
        this.preventToolsFromReport = (String) item[24];
        this.locationCmnts = (String) item[25];
    }

    public CalibrationScheduleObjDTO(Long count, String gType, String toolNum, String category, String location, String businessUnit, String locationCode, String toolNumDesc, Long frequency, String commRefNum, String technician, Date calDueDate, Long calUses, String calIntOrExt, String calStandard, String gtStatusCode, String statusCodeLogin, String calSatus, String locationDesc, String workCenter, String groupBy, String groupByDesc, String statCodeLoginFullName, String preventToolsFromReport) {
        this.count = count;
        this.gType = gType;
        this.toolNum = toolNum;
        this.category = category;
        this.location = location;
        this.businessUnit = businessUnit;
        this.locationCode = locationCode;
        this.toolNumDesc = toolNumDesc;
        this.frequency = frequency;
        this.commRefNum = commRefNum;
        this.technician = technician;
        this.calDueDate = calDueDate;
        this.calUses = calUses;
        this.calIntOrExt = calIntOrExt;
        this.calStandard = calStandard;
        this.gtStatusCode = gtStatusCode;
        this.statusCodeLogin = statusCodeLogin;
        this.calSatus = calSatus;
        this.locationDesc = locationDesc;
        this.workCenter = workCenter;
        this.groupBy = groupBy;
        this.groupByDesc = groupByDesc;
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

    public Long getFrequency() {
        return frequency;
    }

    public void setFrequency(Long frequency) {
        this.frequency = frequency;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getTechnician() {
        return technician;
    }

    public void setTechnician(String technician) {
        this.technician = technician;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public Long getCalUses() {
        return calUses;
    }

    public void setCalUses(Long calUses) {
        this.calUses = calUses;
    }

    public String getCalIntOrExt() {
        return calIntOrExt;
    }

    public void setCalIntOrExt(String calIntOrExt) {
        this.calIntOrExt = calIntOrExt;
    }

    public String getCalStandard() {
        return calStandard;
    }

    public void setCalStandard(String calStandard) {
        this.calStandard = calStandard;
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

    public String getCalSatus() {
        return calSatus;
    }

    public void setCalSatus(String calSatus) {
        this.calSatus = calSatus;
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

    public String getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(String groupBy) {
        this.groupBy = groupBy;
    }

    public String getGroupByDesc() {
        return groupByDesc;
    }

    public void setGroupByDesc(String groupByDesc) {
        this.groupByDesc = groupByDesc;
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

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }
    
}

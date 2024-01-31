// LINT_TAG 5678CAD49F39C066ED02776FF55BADAE34604FD2C26A5691A0598C38E6F7A711
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class CalibrationScheduleListDTO {
    private String groupBy;
    private String groupByDesc;
    private String gType;
    private String stockRoom;
    private String groupType;
    private Long subCount;
    private List<CalibrationScheduleObjDTO> calibrationScheduleObj;

    public CalibrationScheduleListDTO() {
    }

    public CalibrationScheduleListDTO(String groupBy, String groupByDesc, String gType, String stockRoom) {
        this.groupBy = groupBy;
        this.groupByDesc = groupByDesc;
        this.gType = gType;
        this.stockRoom = stockRoom;
    }
    
    public CalibrationScheduleListDTO(String groupBy, String groupByDesc, String gType, String stockRoom, List<CalibrationScheduleObjDTO> calibrationScheduleObj) {
        this.groupBy = groupBy;
        this.groupByDesc = groupByDesc;
        this.gType = gType;
        this.stockRoom = stockRoom;
        this.calibrationScheduleObj = calibrationScheduleObj;
    }

    public Long getSubCount() {
        return subCount;
    }

    public void setSubCount(Long subCount) {
        this.subCount = subCount;
    }

    public String getGroupType() {
        return groupType;
    }

    public void setGroupType(String groupType) {
        this.groupType = groupType;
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

    public String getgType() {
        return gType;
    }

    public void setgType(String gType) {
        this.gType = gType;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public List<CalibrationScheduleObjDTO> getCalibrationScheduleObj() {
        return calibrationScheduleObj;
    }

    public void setCalibrationScheduleObj(List<CalibrationScheduleObjDTO> calibrationScheduleObj) {
        this.calibrationScheduleObj = calibrationScheduleObj;
    }

}

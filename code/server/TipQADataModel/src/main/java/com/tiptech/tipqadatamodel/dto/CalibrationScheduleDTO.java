// LINT_TAG 3F43CF1466449B290E35701490247D6C6E61161782AA844CF4F3212611F92A0B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class CalibrationScheduleDTO {
    private String groupBy;
    private String groupByDesc;
    private String gType;
    private String stockRoom;
    private Long subTotal;

    public CalibrationScheduleDTO() {
    }

    public CalibrationScheduleDTO(Object item[]) {
        this.groupBy = (String)item[0];
        this.groupByDesc = (String)item[1];
        this.gType = (String)item[2];
        this.stockRoom = (String)item[3];
    }

    public CalibrationScheduleDTO(String groupBy, String groupByDesc, String gType, String stockRoom) {
        this.groupBy = groupBy;
        this.groupByDesc = groupByDesc;
        this.gType = gType;
        this.stockRoom = stockRoom;
    }

    public Long getSubTotal() {
        return subTotal;
    }

    public void setSubTotal(Long subTotal) {
        this.subTotal = subTotal;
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
}

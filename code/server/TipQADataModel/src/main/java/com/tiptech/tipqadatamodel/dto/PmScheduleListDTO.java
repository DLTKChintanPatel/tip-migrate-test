// LINT_TAG 822EE269EAA263DF58A6A4160C06F8764999EF33684EA50B3273146FC1915522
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
public class PmScheduleListDTO {
    private String groupBy;
    private String groupByDesc;
    private String gType;
    private String stockRoom;
    private String groupType;
    private Long subCount;
    private List<PmScheduleObjDTO> pmScheduleObj;

    public PmScheduleListDTO(String groupBy, String groupByDesc,String gType, String stockRoom) {
        this.groupBy = groupBy;
        this.groupByDesc = groupByDesc;
        this.gType = gType;
        this.stockRoom = stockRoom;
    }

    public PmScheduleListDTO(String groupBy, String groupByDesc, String gType, String stockRoom, String groupType, Long subCount, List<PmScheduleObjDTO> pmScheduleObj) {
        this.groupBy = groupBy;
        this.groupByDesc = groupByDesc;
        this.gType = gType;
        this.stockRoom = stockRoom;
        this.groupType = groupType;
        this.subCount = subCount;
        this.pmScheduleObj = pmScheduleObj;
    }

    public PmScheduleListDTO() {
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

    public String getGroupType() {
        return groupType;
    }

    public void setGroupType(String groupType) {
        this.groupType = groupType;
    }

    public Long getSubCount() {
        return subCount;
    }

    public void setSubCount(Long subCount) {
        this.subCount = subCount;
    }

    public List<PmScheduleObjDTO> getPmScheduleObj() {
        return pmScheduleObj;
    }

    public void setPmScheduleObj(List<PmScheduleObjDTO> pmScheduleObj) {
        this.pmScheduleObj = pmScheduleObj;
    }
}

// LINT_TAG B421EE3CC6144CEE56B1641083526384B72D91B8C7CF6FCDAC1BDDD9C85AEC56
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import java.util.List;


public class GtCalibrationHistorySubReportDTO {
    private Long subTotal;
    private String groupByValue;
    private String assetDesc;
    private String groupByName;
    private String groupBy;
    private List<GtCalibrationHistorySubSubReportDTO> calHistoryList;
    private Date groupByValueDate;

    public Date getGroupByValueDate() {
        return groupByValueDate;
    }

    public void setGroupByValueDate(Date groupByValueDate) {
        this.groupByValueDate = groupByValueDate;
    }

   
    

    public Long getSubTotal() {
        return subTotal;
    }

    public void setSubTotal(Long subTotal) {
        this.subTotal = subTotal;
    }

    public String getGroupByValue() {
        return groupByValue;
    }

    public void setGroupByValue(String groupByValue) {
        this.groupByValue = groupByValue;
    }

    public String getAssetDesc() {
        return assetDesc;
    }

    public void setAssetDesc(String assetDesc) {
        this.assetDesc = assetDesc;
    }

    public String getGroupByName() {
        return groupByName;
    }

    public void setGroupByName(String groupByName) {
        this.groupByName = groupByName;
    }

    public String getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(String groupBy) {
        this.groupBy = groupBy;
    }

    public List<GtCalibrationHistorySubSubReportDTO> getCalHistoryList() {
        return calHistoryList;
    }

    public void setCalHistoryList(List<GtCalibrationHistorySubSubReportDTO> calHistoryList) {
        this.calHistoryList = calHistoryList;
    }
}

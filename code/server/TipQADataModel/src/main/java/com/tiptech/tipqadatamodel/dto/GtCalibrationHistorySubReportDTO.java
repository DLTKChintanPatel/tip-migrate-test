// LINT_TAG C618B51BAE884BF5F58C74554CF7CAF749301A166F9E0925F9B98ACCA0989366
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

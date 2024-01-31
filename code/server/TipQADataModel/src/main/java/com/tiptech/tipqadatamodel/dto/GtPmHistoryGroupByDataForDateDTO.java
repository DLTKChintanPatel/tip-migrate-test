// LINT_TAG 9F0BD95390A99F0D8CB84F5CBFF71F4E04010D55F388EFC9F807849272247A72
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GtPmHistoryGroupByDataForDateDTO {
    private String groupBy;
    private String groupByValue1;
    private String groupByValue2;
    private Long subTotal;
    List<GtPmHistoryGroupByDateListDTO> gtPmHistoryList;

    public GtPmHistoryGroupByDataForDateDTO() {
    }

    public GtPmHistoryGroupByDataForDateDTO(String groupBy, String groupByValue, String groupByValue2, List<GtPmHistoryGroupByDateListDTO> gtPmHistoryList) {
        this.groupBy = groupBy;
        this.groupByValue1 = groupByValue;
        this.groupByValue2 = groupByValue2;
        this.gtPmHistoryList = gtPmHistoryList;
        this.subTotal = Long.valueOf(gtPmHistoryList.size());
    }

    public String getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(String groupBy) {
        this.groupBy = groupBy;
    }
    
    public String getGroupByValue1() {
        return groupByValue1;
    }

    public void setGroupByValue1(String groupByValue1) {
        this.groupByValue1 = groupByValue1;
    }

    public String getGroupByValue2() {
        return groupByValue2;
    }

    public void setGroupByValue2(String groupByValue2) {
        this.groupByValue2 = groupByValue2;
    }

    public Long getSubTotal() {
        return subTotal;
    }

    public void setSubTotal(Long subTotal) {
        this.subTotal = subTotal;
    }

    public List<GtPmHistoryGroupByDateListDTO> getGtPmHistoryList() {
        return gtPmHistoryList;
    }

    public void setGtPmHistoryList(List<GtPmHistoryGroupByDateListDTO> gtPmHistoryList) {
        this.gtPmHistoryList = gtPmHistoryList;
    }
}

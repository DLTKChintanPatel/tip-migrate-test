// LINT_TAG 7D9BD37FC7FBBB3EEAFBE3865F5D5832021B85DB7B2F1151DCAB7A14ADA0B5DE
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class GtPmHistoryGroupByDataNotForDateDTO {
    private String groupBy;
    private String groupByValue1;
    private String groupByValue2;
    private Long subTotal;
    List<GtPmHistoryNotGroupByDateListDTO> gtPmHistoryList;

    public GtPmHistoryGroupByDataNotForDateDTO() {
    }

    public GtPmHistoryGroupByDataNotForDateDTO(String groupBy, String groupByValue1, String groupByValue2, List<GtPmHistoryNotGroupByDateListDTO> gtPmHistoryList) {
        this.groupBy = groupBy;
        this.groupByValue1 = groupByValue1;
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

    public List<GtPmHistoryNotGroupByDateListDTO> getGtPmHistoryList() {
        return gtPmHistoryList;
    }

    public void setGtPmHistoryList(List<GtPmHistoryNotGroupByDateListDTO> gtPmHistoryList) {
        this.gtPmHistoryList = gtPmHistoryList;
    }
}

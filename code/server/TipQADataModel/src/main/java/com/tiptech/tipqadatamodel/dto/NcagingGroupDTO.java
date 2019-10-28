// LINT_TAG F15C9F9DC1F078BE69D14C5EB7626EF9BACABA229C4C4D616EDB7FF271530E51
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.List;

/**
 *
 * @author sanjatul
 */
public class NcagingGroupDTO {
    
    private String groupHeader;
    private String group;
    private String groupDesc;
    private Long totalNcQty;
    private BigDecimal totalDelayTime;
    private BigDecimal avgHoursDelay;
    private BigDecimal avgDaysDelay;
    private List<NcAgingSubGroupDTO> ncAgingList;

    public String getGroupHeader() {
        return groupHeader;
    }

    public void setGroupHeader(String groupHeader) {
        this.groupHeader = groupHeader;
    }

    public String getGroup() {
        return group;
    }

    public void setGroup(String group) {
        this.group = group;
    }

    public String getGroupDesc() {
        return groupDesc;
    }

    public void setGroupDesc(String groupDesc) {
        this.groupDesc = groupDesc;
    }

    public Long getTotalNcQty() {
        return totalNcQty;
    }

    public void setTotalNcQty(Long totalNcQty) {
        this.totalNcQty = totalNcQty;
    }

    public BigDecimal getTotalDelayTime() {
        return totalDelayTime;
    }

    public void setTotalDelayTime(BigDecimal totalDelayTime) {
        this.totalDelayTime = totalDelayTime;
    }

    public BigDecimal getAvgHoursDelay() {
        return avgHoursDelay;
    }

    public void setAvgHoursDelay(BigDecimal avgHoursDelay) {
        this.avgHoursDelay = avgHoursDelay;
    }

    public BigDecimal getAvgDaysDelay() {
        return avgDaysDelay;
    }

    public void setAvgDaysDelay(BigDecimal avgDaysDelay) {
        this.avgDaysDelay = avgDaysDelay;
    }

    public List<NcAgingSubGroupDTO> getNcAgingList() {
        return ncAgingList;
    }

    public void setNcAgingList(List<NcAgingSubGroupDTO> ncAgingList) {
        this.ncAgingList = ncAgingList;
    }

    
}

// LINT_TAG A716FE5666715BA7888F49A9A69661ABBCC91AF03E07F1D4096A85CD714DA0A3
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
 * @author rs
 */
public class CaAgingGroupDTO {
    private String groupHeader;
    private String group;
    private String groupDesc;
    private Long totalCaQty;
    private BigDecimal totalDelayTime;
    private BigDecimal avgHoursDelay;
    private BigDecimal avgDaysDelay;
    private List<CaAgingSubgroupDTO> caAgingList;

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

    public Long getTotalCaQty() {
        return totalCaQty;
    }

    public void setTotalCaQty(Long totalCaQty) {
        this.totalCaQty = totalCaQty;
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

    public List<CaAgingSubgroupDTO> getCaAgingList() {
        return caAgingList;
    }

    public void setCaAgingList(List<CaAgingSubgroupDTO> caAgingList) {
        this.caAgingList = caAgingList;
    }
}

// LINT_TAG EACA0324C839415EC5E85F771F5E7CD4AD5B62F100E9B40B4128FFCEF6F7D1E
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
public class AuditCompletionSummaryGroupsDTO {
    private String groupBy;
    private Long totalGroup;
    private Long conformingCount = 0L;
    private double conformingPercent;
    private Long nonconformingCount = 0L;
    private double nonconformingPercent;
    private Long totalCriteria;
    private String groupByType;

    public String getGroupByType() {
        return groupByType;
    }

    public void setGroupByType(String groupByType) {
        this.groupByType = groupByType;
    }

    public String getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(String groupBy) {
        this.groupBy = groupBy;
    }

    public Long getTotalGroup() {
        return totalGroup;
    }

    public void setTotalGroup(Long totalGroup) {
        this.totalGroup = totalGroup;
    }
    
    public Long getConformingCount() {
        return conformingCount;
    }

    public void setConformingCount(Long conformingCount) {
        this.conformingCount = conformingCount;
    }

    public Long getNonconformingCount() {
        return nonconformingCount;
    }

    public void setNonconformingCount(Long nonconformingCount) {
        this.nonconformingCount = nonconformingCount;
    }
    
    public Long getTotalCriteria() {
        return totalCriteria;
    }

    public void setTotalCriteria(Long totalCriteria) {
        this.totalCriteria = totalCriteria;
    }

    public double getConformingPercent() {
        return conformingPercent;
    }

    public void setConformingPercent(double conformingPercent) {
        this.conformingPercent = conformingPercent;
    }

    public double getNonconformingPercent() {
        return nonconformingPercent;
    }

    public void setNonconformingPercent(double nonconformingPercent) {
        this.nonconformingPercent = nonconformingPercent;
    }
    
}

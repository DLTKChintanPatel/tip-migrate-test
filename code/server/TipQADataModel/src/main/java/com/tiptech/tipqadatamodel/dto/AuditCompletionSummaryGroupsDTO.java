// LINT_TAG 2BC16B462E67AE0F9498CB29B65B84CC93EB1CCC3E786E026EA3062A92A526C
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

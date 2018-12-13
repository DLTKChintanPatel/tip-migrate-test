// LINT_TAG DD923B580EE79457EE95428B164818387D73EE4EFD636F200BD24F18E371B828
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rs
 */
public class auditCompletionAmsnReport {
    private Long amsn;
    private Long conformingCount = 0L;
    private double conformingPercent;
    private Long nonconformingCount = 0L;
    private double nonconformingPercent;
    private Long weightedTotal;
    private Long weightedActual;
    private BigDecimal weightedMax;
    private Date dateScheduled;
    private Date dateStarted;
    private Date dateCompleted;
    private Long totalCriteria;
    private String caInitial;
    private String caOther;

    public Long getAmsn() {
        return amsn;
    }

    public void setAmsn(Long amsn) {
        this.amsn = amsn;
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

    public Long getWeightedTotal() {
        return weightedTotal;
    }

    public void setWeightedTotal(Long weightedTotal) {
        this.weightedTotal = weightedTotal;
    }

    public Long getWeightedActual() {
        return weightedActual;
    }

    public void setWeightedActual(Long weightedActual) {
        this.weightedActual = weightedActual;
    }

    public Date getDateScheduled() {
        return dateScheduled;
    }

    public void setDateScheduled(Date dateScheduled) {
        this.dateScheduled = dateScheduled;
    }

    public Date getDateStarted() {
        return dateStarted;
    }

    public void setDateStarted(Date dateStarted) {
        this.dateStarted = dateStarted;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public Long getTotalCriteria() {
        return totalCriteria;
    }

    public void setTotalCriteria(Long totalCriteria) {
        this.totalCriteria = totalCriteria;
    }

    public String getCaInitial() {
        return caInitial;
    }

    public void setCaInitial(String caInitial) {
        this.caInitial = caInitial;
    }

    public String getCaOther() {
        return caOther;
    }

    public void setCaOther(String caOther) {
        this.caOther = caOther;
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
    public BigDecimal getWeightedMax() {
        return weightedMax;
    }

    public void setWeightedMax(BigDecimal weightedMax) {
        this.weightedMax = weightedMax;
    }
}

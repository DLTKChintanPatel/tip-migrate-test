// LINT_TAG 18821B7358CE19E44B373FF5A7C95E158083CB16ACF75840C465769AA1D1EBFF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import static java.util.Objects.isNull;

/**
 *
 * @author mob
 */
public class SupplierDelivery {
    private String businessUnit;
    private String receiverNum;
    private Long srReceiverId;
    private String supplier;
    private String siteCode;
    private String partNumber;
    private String poNumber;
    private Long lineNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRec;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dueDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompleted;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date scheduleDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOrgPromised;
    private BigDecimal qtyAccepted;
    private BigDecimal qtyRejected;
    private BigDecimal lotQty;
    private BigDecimal srLotQty;
    private BigDecimal ratingFactor;
    private BigDecimal daysEarly;
    private BigDecimal daysLate;
    private BigDecimal qtyEarly;
    private BigDecimal qtyLate;
    private BigDecimal lotEarly;
    private BigDecimal lotLate;
    private String srCategory;
    private long srCategoryRev;
    private String status;
    
    public SupplierDelivery(Object[] queryResult) {
        this.businessUnit = (String)queryResult[0];
        this.receiverNum = (String)queryResult[1];
        if (!isNull(queryResult[2])) {
            long rid = ((BigDecimal)queryResult[2]).longValue();
            this.srReceiverId = rid;
        }
        this.supplier = (String)queryResult[3];
        this.siteCode = (String)queryResult[4];
        this.partNumber = (String)queryResult[5];
        this.poNumber = (String)queryResult[6];
        if (!isNull(queryResult[7])) {
            long ln = ((BigDecimal)queryResult[7]).longValue();
            this.lineNumber = ln;
        }
        this.dateRec = (Date)queryResult[8];
        this.dueDate = (Date)queryResult[9];
        this.dateCompleted = (Date)queryResult[10];
        this.scheduleDate = (Date)queryResult[11];
        this.dateOrgPromised = (Date)queryResult[12];
        this.qtyAccepted = (BigDecimal)queryResult[13];
        this.qtyRejected = (BigDecimal)queryResult[14];
        this.lotQty = (BigDecimal)queryResult[15];
        this.srLotQty = (BigDecimal)queryResult[16];
    }
    
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public Long getSrReceiverId() {
        return srReceiverId;
    }

    public void setSrReceiverId(Long srReceiverId) {
        this.srReceiverId = srReceiverId;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public Date getDateRec() {
        return dateRec;
    }

    public void setDateRec(Date dateRec) {
        this.dateRec = dateRec;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public Date getScheduleDate() {
        return scheduleDate;
    }

    public void setScheduleDate(Date scheduleDate) {
        this.scheduleDate = scheduleDate;
    }

    public Date getDateOrgPromised() {
        return dateOrgPromised;
    }

    public void setDateOrgPromised(Date dateOrgPromised) {
        this.dateOrgPromised = dateOrgPromised;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public BigDecimal getQtyRejected() {
        return qtyRejected;
    }

    public void setQtyRejected(BigDecimal qtyRejected) {
        this.qtyRejected = qtyRejected;
    }

    public BigDecimal getLotQty() {
        return lotQty;
    }

    public void setLotQty(BigDecimal lotQty) {
        this.lotQty = lotQty;
    }

    public BigDecimal getSrLotQty() {
        return srLotQty;
    }

    public void setSrLotQty(BigDecimal srLotQty) {
        this.srLotQty = srLotQty;
    }

    public BigDecimal getRatingFactor() {
        return ratingFactor;
    }

    public void setRatingFactor(BigDecimal ratingFactor) {
        this.ratingFactor = ratingFactor;
    }

    public BigDecimal getDaysEarly() {
        return daysEarly;
    }

    public void setDaysEarly(BigDecimal daysEarly) {
        this.daysEarly = daysEarly;
    }

    public BigDecimal getDaysLate() {
        return daysLate;
    }

    public void setDaysLate(BigDecimal daysLate) {
        this.daysLate = daysLate;
    }

    public BigDecimal getQtyEarly() {
        return qtyEarly;
    }

    public void setQtyEarly(BigDecimal qtyEarly) {
        this.qtyEarly = qtyEarly;
    }

    public BigDecimal getQtyLate() {
        return qtyLate;
    }

    public void setQtyLate(BigDecimal qtyLate) {
        this.qtyLate = qtyLate;
    }

    public BigDecimal getLotEarly() {
        return lotEarly;
    }

    public void setLotEarly(BigDecimal lotEarly) {
        this.lotEarly = lotEarly;
    }

    public BigDecimal getLotLate() {
        return lotLate;
    }

    public void setLotLate(BigDecimal lotLate) {
        this.lotLate = lotLate;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public long getSrCategoryRev() {
        return srCategoryRev;
    }

    public void setSrCategoryRev(long srCategoryRev) {
        this.srCategoryRev = srCategoryRev;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    @Override
    public String toString() {
        return this.receiverNum + this.businessUnit;
    }
}

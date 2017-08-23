/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author mob
 */
public class SupplierRIDeliveryResponseDTO extends BaseDTO {
    private String businessUnit;
    private String receiverNum;
    private long srReceiverId;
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
    private BigDecimal lotsEarly;
    private BigDecimal lotsLate;
    private String srCategory;
    private long srCategoryRev;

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

    public BigDecimal getLotsEarly() {
        return lotsEarly;
    }

    public void setLotsEarly(BigDecimal lotsEarly) {
        this.lotsEarly = lotsEarly;
    }

    public BigDecimal getLotsLate() {
        return lotsLate;
    }

    public void setLotsLate(BigDecimal lotsLate) {
        this.lotsLate = lotsLate;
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

}

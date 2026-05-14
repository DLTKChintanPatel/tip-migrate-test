// LINT_TAG CEAF24FC6EF98527AEB6C171539433686CCC224675AA90142A6DE21EA0D4E784
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "GT_INVENTORY_TRANS")
public class GtInventoryTrans extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "GT_INVENTORY_TRANS_PK")
    private long gtInventoryTransPk;
    @Column(name = "ITEM_NUMBER", length = 20)
    private String itemNumber;
    @Column(name = "GTYPE", length = 4)
    private String gtype;
    @Column(name = "STOCK_ROOM", length = 2)
    private String stockRoom;
    @Column(name = "TRANS_QTY")
    private Long transQty;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "TRANS_DATE", length = 7)
    private Date transDate;
    @Column(name = "TRANS_BY", length = 8)
    private String transBy;
    @Column(name = "WORK_ORDER", length = 50)
    private String workOrder;
    @Column(name = "TRANS_STATUS", length = 1)
    private String transStatus;
    @Column(name = "UNIT_OF_MEASURE", length = 4)
    private String unitOfMeasure;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "COST")
    private BigDecimal cost;
    @Column(name = "EXTENDED_COST")
    private BigDecimal extendedCost;
    @Column(name = "COMMENTS_MTSN")
    private Long commentsMtsn;

    public long getGtInventoryTransPk() {
        return gtInventoryTransPk;
    }

    public void setGtInventoryTransPk(long gtInventoryTransPk) {
        this.gtInventoryTransPk = gtInventoryTransPk;
    }

    public String getItemNumber() {
        return itemNumber;
    }

    public void setItemNumber(String itemNumber) {
        this.itemNumber = itemNumber;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public Long getTransQty() {
        return transQty;
    }

    public void setTransQty(Long transQty) {
        this.transQty = transQty;
    }

    public Date getTransDate() {
        return transDate;
    }

    public void setTransDate(Date transDate) {
        this.transDate = transDate;
    }

    public String getTransBy() {
        return transBy;
    }

    public void setTransBy(String transBy) {
        this.transBy = transBy;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getTransStatus() {
        return transStatus;
    }

    public void setTransStatus(String transStatus) {
        this.transStatus = transStatus;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public BigDecimal getCost() {
        return cost;
    }

    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }

    public BigDecimal getExtendedCost() {
        return extendedCost;
    }

    public void setExtendedCost(BigDecimal extendedCost) {
        this.extendedCost = extendedCost;
    }

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }
}
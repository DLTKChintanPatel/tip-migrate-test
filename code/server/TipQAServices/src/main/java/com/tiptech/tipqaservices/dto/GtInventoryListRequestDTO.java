// LINT_TAG 938EAC70D0C48C62BA085AFCCEEFAB647AB83FEB42362D1791A8394213F86ACE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.math.BigDecimal;
import java.util.Date;

public class GtInventoryListRequestDTO extends BaseRequestDTO {
    private String itemNumber;
    private String location;
    private Long reorder;
    private Long qtyOnHand;
    private Date lastActivity;
    private Long reorderQty;
    private String unitOfMeasure;
    private BigDecimal cost;
    private BigDecimal extendedCost;
    private boolean qtyOnHandGreaterThanZero;

    public String getItemNumber() {
        return itemNumber;
    }

    public void setItemNumber(String itemNumber) {
        this.itemNumber = itemNumber;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Long getReorder() {
        return reorder;
    }

    public void setReorder(Long reorder) {
        this.reorder = reorder;
    }

    public Long getQtyOnHand() {
        return qtyOnHand;
    }

    public void setQtyOnHand(Long qtyOnHand) {
        this.qtyOnHand = qtyOnHand;
    }

    public Date getLastActivity() {
        return lastActivity;
    }

    public void setLastActivity(Date lastActivity) {
        this.lastActivity = lastActivity;
    }

    public Long getReorderQty() {
        return reorderQty;
    }

    public void setReorderQty(Long reorderQty) {
        this.reorderQty = reorderQty;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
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

    public boolean isQtyOnHandGreaterThanZero() {
        return qtyOnHandGreaterThanZero;
    }

    public void setQtyOnHandGreaterThanZero(boolean qtyOnHandGreaterThanZero) {
        this.qtyOnHandGreaterThanZero = qtyOnHandGreaterThanZero;
    }
}

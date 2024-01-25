// LINT_TAG 29648520B613F9D4334DF8163A81FB6F0F31D0E228EE6084BAC61160BC90E7B3
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.math.BigDecimal;
import java.util.Date;

public class GtInventoryTransListRequestDTO extends BaseRequestDTO {
    private String itemNumber;
    private Long transQty;
    private Date transDate;
    private String transBy;
    private String workOrder;
    private String transStatus;
    private String unitOfMeasure;
    private BigDecimal cost;
    private BigDecimal extendedCost;

    public String getItemNumber() {
        return itemNumber;
    }

    public void setItemNumber(String itemNumber) {
        this.itemNumber = itemNumber;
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
}

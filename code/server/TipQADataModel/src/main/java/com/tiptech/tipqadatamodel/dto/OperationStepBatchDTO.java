// LINT_TAG 2D21899AA5BF67CAF1FC00C354E975B5CCE9BF7645CDCDA8FD6D47E5CFEFD375
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class OperationStepBatchDTO {
    //Operation step related fields
    private long stepSn;
    private long minStepSn;
    private String operatinoStatus;
    private long stepOrder;
    private long stepOrderSub;
    private String stepOrderDesc;
    private String operationCode;
    private String operationDesc;
    private BigDecimal qtyMfg;

    //Batch related fields
    private long sfeBatchRecordsPk;
    private String batchNumber;
    private Long quantity;
    private String status;

    public long getStepSn() {
        return stepSn;
    }

    public void setStepSn(long stepSn) {
        this.stepSn = stepSn;
    }

    public long getMinStepSn() {
        return minStepSn;
    }

    public void setMinStepSn(long minStepSn) {
        this.minStepSn = minStepSn;
    }

    public String getOperatinoStatus() {
        return operatinoStatus;
    }

    public void setOperatinoStatus(String operatinoStatus) {
        this.operatinoStatus = operatinoStatus;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public BigDecimal getQtyMfg() {
        return qtyMfg;
    }

    public void setQtyMfg(BigDecimal qtyMfg) {
        this.qtyMfg = qtyMfg;
    }

    public long getSfeBatchRecordsPk() {
        return sfeBatchRecordsPk;
    }

    public void setSfeBatchRecordsPk(long sfeBatchRecordsPk) {
        this.sfeBatchRecordsPk = sfeBatchRecordsPk;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public Long getQuantity() {
        return quantity;
    }

    public void setQuantity(Long quantity) {
        this.quantity = quantity;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
 }

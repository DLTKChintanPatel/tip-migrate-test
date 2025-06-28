// LINT_TAG 6E1B2E900162CEF9A5F8EDEB17A10EE1F5CD4BD9A6364811802101D874F141C

package com.tiptech.tipqadatamodel.dto;


public class OperationTimeLapseBatchDataDTO {
    private long operationTimeLapseDataPk;
    private long gOperationPk;
    private long opCodeRevision;
    private long gUiElementPk;
    private long dataSegmentPk;
    private long operationCodeCollectionPk;
    private long stepOrder;
    private long subStepOrder;
    private String batchNumber;
    private String opCollectionBatchNumber;
    private Long modulePk;

    public long getOperationTimeLapseDataPk() {
        return operationTimeLapseDataPk;
    }

    public void setOperationTimeLapseDataPk(long operationTimeLapseDataPk) {
        this.operationTimeLapseDataPk = operationTimeLapseDataPk;
    }

    public long getgOperationPk() {
        return gOperationPk;
    }

    public void setgOperationPk(long gOperationPk) {
        this.gOperationPk = gOperationPk;
    }

    public long getOpCodeRevision() {
        return opCodeRevision;
    }

    public void setOpCodeRevision(long opCodeRevision) {
        this.opCodeRevision = opCodeRevision;
    }

    public long getgUiElementPk() {
        return gUiElementPk;
    }

    public void setgUiElementPk(long gUiElementPk) {
        this.gUiElementPk = gUiElementPk;
    }

    public long getDataSegmentPk() {
        return dataSegmentPk;
    }

    public void setDataSegmentPk(long dataSegmentPk) {
        this.dataSegmentPk = dataSegmentPk;
    }

    public long getOperationCodeCollectionPk() {
        return operationCodeCollectionPk;
    }

    public void setOperationCodeCollectionPk(long operationCodeCollectionPk) {
        this.operationCodeCollectionPk = operationCodeCollectionPk;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public String getOpCollectionBatchNumber() {
        return opCollectionBatchNumber;
    }

    public void setOpCollectionBatchNumber(String opCollectionBatchNumber) {
        this.opCollectionBatchNumber = opCollectionBatchNumber;
    }

    public Long getModulePk() {
        return modulePk;
    }

    public void setModulePk(Long modulePk) {
        this.modulePk = modulePk;
    }
}

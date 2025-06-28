// LINT_TAG 9BB7108CB99F497EE59D799BC2919E139E44A766E0A002342D32304824E253AE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


public class OperationTimeLapseData extends DomainBase {
    private long operationTimeLapseDataPk;
    private long gOperationPk;
    private long opCodeRevision;
    private long gUiElementPk;
    private long dataSegmentPk;
    private long operationCodeCollectionPk;
    private long stepOrder;
    private long subStepOrder;
    private Long modulePk;
    
    public OperationTimeLapseData() {
    
    }
    
    public OperationTimeLapseData(long operationTimeLapseDataPk, long gOperationPk, long gUiElementPk, long dataSegmentPk, long operationCodeCollectionPk, long opCodeRevision, long stepOrder, long subStepOrder) {
        this.operationTimeLapseDataPk = operationTimeLapseDataPk;
        this.gOperationPk = gOperationPk;
        this.gUiElementPk = gUiElementPk;
        this.dataSegmentPk = dataSegmentPk;
        this.operationCodeCollectionPk = operationCodeCollectionPk;
        this.opCodeRevision = opCodeRevision;
        this.stepOrder = stepOrder;
        this.subStepOrder = subStepOrder;
    }

    public void setOperationTimeLapseDataPk(long operationTimeLapseDataPk) {
        this.operationTimeLapseDataPk = operationTimeLapseDataPk;
    }

    public void setgOperationPk(long gOperationPk) {
        this.gOperationPk = gOperationPk;
    }

    public void setgUiElementPk(long gUiElementPk) {
        this.gUiElementPk = gUiElementPk;
    }

    public void setDataSegmentPk(long dataSegmentPk) {
        this.dataSegmentPk = dataSegmentPk;
    }

    public void setOperationCodeCollectionPk(long operationCodeCollectionPk) {
        this.operationCodeCollectionPk = operationCodeCollectionPk;
    }

    public void setOpCodeRevision(long opCodeRevision) {
        this.opCodeRevision = opCodeRevision;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public void setSubStepOrder(long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public long getOperationTimeLapseDataPk() {
        return operationTimeLapseDataPk;
    }

    public long getgOperationPk() {
        return gOperationPk;
    }

    public long getgUiElementPk() {
        return gUiElementPk;
    }

    public long getDataSegmentPk() {
        return dataSegmentPk;
    }

    public long getOperationCodeCollectionPk() {
        return operationCodeCollectionPk;
    }

    public long getOpCodeRevision() {
        return opCodeRevision;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public long getSubStepOrder() {
        return subStepOrder;
    }

    public Long getModulePk() {
        return modulePk;
    }

    public void setModulePk(Long modulePk) {
        this.modulePk = modulePk;
    }
}
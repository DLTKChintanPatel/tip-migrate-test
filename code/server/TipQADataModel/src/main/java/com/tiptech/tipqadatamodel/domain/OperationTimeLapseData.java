// LINT_TAG 9BB7108CB99F497EE59D799BC2919E139E44A766E0A002342D32304824E253AE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "OPERATION_TIME_LAPSE_DATA")
public class OperationTimeLapseData extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "OPERATION_TIME_LAPSE_DATA_PK")
    private long operationTimeLapseDataPk;
    @Column(name = "G_OPERATION_PK", nullable = false)
    private long gOperationPk;
    @Column(name = "OP_CODE_REVISION", nullable = false)
    private long opCodeRevision;
    @Column(name = "G_UI_ELEMENT_PK", nullable = false)
    private long gUiElementPk;
    @Column(name = "DATA_SEGMENT_PK", nullable = false)
    private long dataSegmentPk;
    @Column(name = "OPERATION_CODE_COLLECTION_PK", nullable = false)
    private long operationCodeCollectionPk;
    @Column(name = "STEP_ORDER", nullable = false)
    private long stepOrder;
    @Column(name = "SUB_STEP_ORDER", nullable = false)
    private long subStepOrder;
    @Column(name = "MODULE_PK")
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
// LINT_TAG 91FA800694AEA09732BD6B81B0BACA8F459F962889289DDD4E0DD3BF57965559
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SupplierCaTransaction;
import java.util.ArrayList;
import java.util.List;


public class CaTransactionsByPenaltyType {
    
    private List<SupplierCaTransaction> caCreated;
    private List<SupplierCaTransaction> lateResponse;
    private List<SupplierCaTransaction> lateAction;
    private List<SupplierCaTransaction> lateActionInTask;

    public CaTransactionsByPenaltyType() {
        this.caCreated = new ArrayList<>();
        this.lateResponse = new ArrayList<>();
        this.lateAction = new ArrayList<>();
        this.lateActionInTask = new ArrayList<>();
    }
    
    public List<SupplierCaTransaction> getCaCreated() {
        return caCreated;
    }

    public void setCaCreated(List<SupplierCaTransaction> caCreated) {
        this.caCreated = caCreated;
    }

    public List<SupplierCaTransaction> getLateResponse() {
        return lateResponse;
    }

    public void setLateResponse(List<SupplierCaTransaction> lateResponse) {
        this.lateResponse = lateResponse;
    }

    public List<SupplierCaTransaction> getLateAction() {
        return lateAction;
    }

    public void setLateAction(List<SupplierCaTransaction> lateAction) {
        this.lateAction = lateAction;
    }

    public List<SupplierCaTransaction> getLateActionInTask() {
        return lateActionInTask;
    }

    public void setLateActionInTask(List<SupplierCaTransaction> lateActionInTask) {
        this.lateActionInTask = lateActionInTask;
    }

}

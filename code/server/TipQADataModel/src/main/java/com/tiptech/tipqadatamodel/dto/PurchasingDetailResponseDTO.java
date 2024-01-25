/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.PurchasingDetailClause;
import com.tiptech.tipqadatamodel.domain.PurchasingDetailReceipt;
import com.tiptech.tipqadatamodel.domain.PurchasingDetailShipment;
import java.util.List;

/**
 * author: mwi
 */

public class PurchasingDetailResponseDTO extends BaseDTO {
    private List<PurchasingDetailReceipt> receipts;
    private List<PurchasingDetailClause> clauses;
    private List<PurchasingDetailShipment> shipments;
    
    public List<PurchasingDetailReceipt> getReceipts() {
        return receipts;
    }

    public void setReceipts(List<PurchasingDetailReceipt> receipts) {
        this.receipts = receipts;
    }

    public List<PurchasingDetailClause> getClauses() {
        return clauses;
    }

    public void setClauses(List<PurchasingDetailClause> clauses) {
        this.clauses = clauses;
    }

    public List<PurchasingDetailShipment> getShipments() {
        return shipments;
    }

    public void setShipments(List<PurchasingDetailShipment> shipments) {
        this.shipments = shipments;
    }
    
}
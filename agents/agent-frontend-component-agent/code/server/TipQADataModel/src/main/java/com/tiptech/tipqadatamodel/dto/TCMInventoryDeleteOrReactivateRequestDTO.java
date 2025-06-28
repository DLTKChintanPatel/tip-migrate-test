// LINT_TAG AC3C57CE38D2F514485583240E7BC6BE4024ED78B4A581DA30AA8780706E7D82
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rafiul
 */
public class TCMInventoryDeleteOrReactivateRequestDTO extends BaseRequestDTO{
    private long tcmInventoryPk;
    private Long risn;
    private String inventoryItemNumber;
    private Boolean skipReceiverValidation;

    public TCMInventoryDeleteOrReactivateRequestDTO() {
    }

    public TCMInventoryDeleteOrReactivateRequestDTO(long inventoryItemNumber) {
        this.tcmInventoryPk = inventoryItemNumber;
    }

    public long getTcmInventoryPk() {
        return tcmInventoryPk;
    }

    public void setTcmInventoryPk(long inventoryItemNumber) {
        this.tcmInventoryPk = inventoryItemNumber;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public Boolean getSkipReceiverValidation() {
        return skipReceiverValidation;
    }

    public void setSkipReceiverValidation(Boolean skipReceiverValidation) {
        this.skipReceiverValidation = skipReceiverValidation;
    }
}

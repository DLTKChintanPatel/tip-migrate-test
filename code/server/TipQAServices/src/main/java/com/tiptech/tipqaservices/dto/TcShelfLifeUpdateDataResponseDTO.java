// LINT_TAG 370A264C77611E5B3DBEC3FB65A2AB2D4DB394B1464B5EBB395D6D5066294664
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class TcShelfLifeUpdateDataResponseDTO extends BaseDTO {
    private String partNumber;
    private String inventoryItemNumber;
    private Long shelfLife;
    private Long roomLifeMinutes;
    private Long remainingRoomMinutes;
    private long tcmInventoryPk;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public Long getShelfLife() {
        return shelfLife;
    }

    public void setShelfLife(Long shelfLife) {
        this.shelfLife = shelfLife;
    }

    public Long getRoomLifeMinutes() {
        return roomLifeMinutes;
    }

    public void setRoomLifeMinutes(Long roomLifeMinutes) {
        this.roomLifeMinutes = roomLifeMinutes;
    }

    public Long getRemainingRoomMinutes() {
        return remainingRoomMinutes;
    }

    public void setRemainingRoomMinutes(Long remainingRoomMinutes) {
        this.remainingRoomMinutes = remainingRoomMinutes;
    }

    public long getTcmInventoryPk() {
        return tcmInventoryPk;
    }

    public void setTcmInventoryPk(long tcmInventoryPk) {
        this.tcmInventoryPk = tcmInventoryPk;
    }
}

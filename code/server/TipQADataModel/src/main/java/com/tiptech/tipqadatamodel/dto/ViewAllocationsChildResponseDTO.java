// LINT_TAG 1EAB52A842F303DF8A747695FE7E63527BF0E7A40A39400D87A041A31840674B
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;


public class ViewAllocationsChildResponseDTO{
    private String workOrder;
    private String partNumber;
    private String partDescription;
    private String materialSupplier;
    private String inventoryItemNumber;
    private String shelfExpiresAt;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date roomExpiresAt;
    private String preReleaseNumber;
    private String author;
    private String oven;

    public ViewAllocationsChildResponseDTO() {}

    public ViewAllocationsChildResponseDTO(MaterialInfoQueryResultDTO dto, String shelfExpiresAt) {
        setWorkOrder(dto.getWorkOrder());
        setPartNumber(dto.getPartNumber());
        setPartDescription(dto.getPartDescription());
        setMaterialSupplier(dto.getMaterialSupplier());
        setInventoryItemNumber(dto.getInventoryItemNumber());
        setShelfExpiresAt(shelfExpiresAt);
        setRoomExpiresAt(dto.getRoomExpiresAt());
        setPreReleaseNumber(dto.getPreReleaseNumber());
        setAuthor(dto.getAuthor());
        setOven(dto.getOven());
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
    }

    public String getMaterialSupplier() {
        return materialSupplier;
    }

    public void setMaterialSupplier(String materialSupplier) {
        this.materialSupplier = materialSupplier;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getShelfExpiresAt() {
        return shelfExpiresAt;
    }

    public void setShelfExpiresAt(String shelfExpiresAt) {
        this.shelfExpiresAt = shelfExpiresAt;
    }

    public Date getRoomExpiresAt() {
        return roomExpiresAt;
    }

    public void setRoomExpiresAt(Date roomExpiresAt) {
        this.roomExpiresAt = roomExpiresAt;
    }

    public String getPreReleaseNumber() {
        return preReleaseNumber;
    }

    public void setPreReleaseNumber(String preReleaseNumber) {
        this.preReleaseNumber = preReleaseNumber;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getOven() {
        return oven;
    }

    public void setOven(String oven) {
        this.oven = oven;
    }
}

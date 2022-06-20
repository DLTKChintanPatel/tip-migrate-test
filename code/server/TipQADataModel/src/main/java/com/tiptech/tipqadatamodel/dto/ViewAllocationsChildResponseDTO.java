// LINT_TAG 1EA3B892956EFF12430CA762EC5040C56487539789235A5DFC2FD16C6B5BF04C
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
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date shelfExpiresAt;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date roomExpiresAt;
    private String preReleaseNumber;
    private String author;
    private String oven;

    public ViewAllocationsChildResponseDTO() {}

    public ViewAllocationsChildResponseDTO(MaterialInfoQueryResultDTO dto) {
        setWorkOrder(dto.getWorkOrder());
        setPartNumber(dto.getPartNumber());
        setPartDescription(dto.getPartDescription());
        setMaterialSupplier(dto.getMaterialSupplier());
        setInventoryItemNumber(dto.getInventoryItemNumber());
        setShelfExpiresAt(dto.getShelfExpiresAt());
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

    public Date getShelfExpiresAt() {
        return shelfExpiresAt;
    }

    public void setShelfExpiresAt(Date shelfExpiresAt) {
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

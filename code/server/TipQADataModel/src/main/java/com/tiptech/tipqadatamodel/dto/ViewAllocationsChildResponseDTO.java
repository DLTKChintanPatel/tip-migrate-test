// LINT_TAG 9CEF4D2F08EB2DDFAC6E63731FD0DB9954F56943493BDB4F5A1E5D85D5F011CE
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
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private String remainingRoomMinutes;
    private Date materialHandlingExpirationDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date handlingLifeExpiresAt;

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
        setMaterialHandlingExpirationDate(dto.getMaterialHandlingExpirationDate());
        setRemainingRoomMinutes(dto.getRemainingRoomMinutes());
        setHandlingLifeExpiresAt(dto.getHandlingLifeExpiresAt());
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

    public String getRemainingRoomMinutes() {
        return remainingRoomMinutes;
    }

    public void setRemainingRoomMinutes(String remainingRoomMinutes) {
        this.remainingRoomMinutes = remainingRoomMinutes;
    }

    public Date getMaterialHandlingExpirationDate() {
        return materialHandlingExpirationDate;
    }

    public void setMaterialHandlingExpirationDate(Date materialHandlingExpirationDate) {
        this.materialHandlingExpirationDate = materialHandlingExpirationDate;
    }

    public Date getHandlingLifeExpiresAt() {
        return handlingLifeExpiresAt;
    }

    public void setHandlingLifeExpiresAt(Date handlingLifeExpiresAt) {
        this.handlingLifeExpiresAt = handlingLifeExpiresAt;
    }
}

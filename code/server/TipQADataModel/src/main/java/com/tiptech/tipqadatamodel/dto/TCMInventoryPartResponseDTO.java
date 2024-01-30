// LINT_TAG A192F084BDDE9C2459B12B0DF6BADBBA7308765B50268C8AAADDDD9D6D201BB7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author rafiul
 */
public class TCMInventoryPartResponseDTO extends BaseDTO {
    String partPlanner;
    String partBuyer;
    String partDesc;
    String supplierName;
    long shelfLife;
    String msdsNumber;
    long shelfLifeWarningDays;
    long roomLifeMinutes;
    long roomLifeWarningMinutes;
    long requalificationLimit;
    String requireManufactureDate;
    @JsonProperty
    private String mslLevel;
    private Long shelfLifeDaysWip;
    private Long coolerLifeMinutes;
    private Long coolerLifeWarningMinutes;
    private Long lifeLimitDays;
    private String itemMasterUom;
    private String shelfLifeCalcDateType;
    private Long storageLifeDays;
    private Long handlingLifeMinutes;
    private Long handlingLifeWarningMinutes;

    public TCMInventoryPartResponseDTO() {
    }

    public TCMInventoryPartResponseDTO(String partPlanner, String partBuyer, String partDesc, String supplierName, long shelfLife, String msdsNumber, long shelfLifeWarningDays, long roomLifeMinutes, long roomLifeWarningMinutes, long requalificationLimit) {
        this.partPlanner = partPlanner;
        this.partBuyer = partBuyer;
        this.partDesc = partDesc;
        this.supplierName = supplierName;
        this.shelfLife = shelfLife;
        this.msdsNumber = msdsNumber;
        this.requalificationLimit = requalificationLimit;
        this.shelfLifeWarningDays = shelfLifeWarningDays;
        this.roomLifeMinutes = roomLifeMinutes;
        this.roomLifeWarningMinutes = roomLifeWarningMinutes;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public long getShelfLife() {
        return shelfLife;
    }

    public void setShelfLife(long shelfLife) {
        this.shelfLife = shelfLife;
    }

    public String getMsdsNumber() {
        return msdsNumber;
    }

    public void setMsdsNumber(String msdsNumber) {
        this.msdsNumber = msdsNumber;
    }

    public long getShelfLifeWarningDays() {
        return shelfLifeWarningDays;
    }

    public void setShelfLifeWarningDays(long shelfLifeWarningDays) {
        this.shelfLifeWarningDays = shelfLifeWarningDays;
    }

    public long getRoomLifeMinutes() {
        return roomLifeMinutes;
    }

    public void setRoomLifeMinutes(long roomLifeMinutes) {
        this.roomLifeMinutes = roomLifeMinutes;
    }

    public long getRoomLifeWarningMinutes() {
        return roomLifeWarningMinutes;
    }

    public void setRoomLifeWarningMinutes(long roomLifeWarningMinutes) {
        this.roomLifeWarningMinutes = roomLifeWarningMinutes;
    }

    public long getRequalificationLimit() {
        return requalificationLimit;
    }

    public void setRequalificationLimit(long requalificationLimit) {
        this.requalificationLimit = requalificationLimit;
    }

    public String getRequireManufactureDate() {
        return requireManufactureDate;
    }

    public void setRequireManufactureDate(String requireManufactureDate) {
        this.requireManufactureDate = requireManufactureDate;
    }

    public String getMslLevel() {
        return mslLevel;
    }

    public void setMslLevel(String mslLevel) {
        this.mslLevel = mslLevel;
    }

    public Long getShelfLifeDaysWip() {
        return shelfLifeDaysWip;
    }

    public void setShelfLifeDaysWip(Long shelfLifeDaysWip) {
        this.shelfLifeDaysWip = shelfLifeDaysWip;
    }

    public Long getCoolerLifeMinutes() {
        return coolerLifeMinutes;
    }

    public void setCoolerLifeMinutes(Long coolerLifeMinutes) {
        this.coolerLifeMinutes = coolerLifeMinutes;
    }

    public Long getCoolerLifeWarningMinutes() {
        return coolerLifeWarningMinutes;
    }

    public void setCoolerLifeWarningMinutes(Long coolerLifeWarningMinutes) {
        this.coolerLifeWarningMinutes = coolerLifeWarningMinutes;
    }

    public Long getLifeLimitDays() {
        return lifeLimitDays;
    }

    public void setLifeLimitDays(Long lifeLimitDays) {
        this.lifeLimitDays = lifeLimitDays;
    }

    public String getItemMasterUom() {
        return itemMasterUom;
    }

    public void setItemMasterUom(String itemMasterUom) {
        this.itemMasterUom = itemMasterUom;
    }

    public String getShelfLifeCalcDateType() {
        return shelfLifeCalcDateType;
    }

    public void setShelfLifeCalcDateType(String shelfLifeCaclDateType) {
        this.shelfLifeCalcDateType = shelfLifeCaclDateType;
    }

    public Long getStorageLifeDays() {
        return storageLifeDays;
    }

    public void setStorageLifeDays(Long storageLifeDays) {
        this.storageLifeDays = storageLifeDays;
    }

    public Long getHandlingLifeMinutes() {
        return handlingLifeMinutes;
    }

    public void setHandlingLifeMinutes(Long handlingLifeMinutes) {
        this.handlingLifeMinutes = handlingLifeMinutes;
    }

    public Long getHandlingLifeWarningMinutes() {
        return handlingLifeWarningMinutes;
    }

    public void setHandlingLifeWarningMinutes(Long handlingLifeWarningMinutes) {
        this.handlingLifeWarningMinutes = handlingLifeWarningMinutes;
    }
}

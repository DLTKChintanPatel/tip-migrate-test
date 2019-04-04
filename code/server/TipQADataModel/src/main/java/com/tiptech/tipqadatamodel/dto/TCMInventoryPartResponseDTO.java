// LINT_TAG 7471B2B65A97D57C279C4B65D9B6D223AC6B3DF2999F2FB4A825F784BD2D77EA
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
}

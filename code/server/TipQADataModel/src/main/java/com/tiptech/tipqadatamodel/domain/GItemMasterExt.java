// LINT_TAG 8EB4ACB877F00C58E06298C8613CC1D5846969D5C5D5D22ECEDF1D362670856F
package com.tiptech.tipqadatamodel.domain;

public class GItemMasterExt extends DomainBase {

    private Long shelfLifeWarningDays;
    private Long shelfLifeDaysWip;
    private String temperatureControlledItem;
    private Long roomLifeMinutes;
    private Long roomLifeWarningMinutes;
    private Long minimumWarmupDays;
    private Long requalificationLimit;
    private String cureType;
    private String partNumber;
    private String businessUnit;
    private long gItemMasterPk;
    private String planningApprovalType;
    private String manufacturingPlanRequired;
    private String traceByInventoryItemNumber;

    public GItemMasterExt() {
        
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public Long getShelfLifeWarningDays() {
        return shelfLifeWarningDays;
    }

    public void setShelfLifeWarningDays(Long shelfLifeWarningDays) {
        this.shelfLifeWarningDays = shelfLifeWarningDays;
    }

    public Long getShelfLifeDaysWip() {
        return shelfLifeDaysWip;
    }

    public void setShelfLifeDaysWip(Long shelfLifeDaysWip) {
        this.shelfLifeDaysWip = shelfLifeDaysWip;
    }

    public String getTemperatureControlledItem() {
        return temperatureControlledItem;
    }

    public void setTemperatureControlledItem(String temperatureControlledItem) {
        this.temperatureControlledItem = temperatureControlledItem;
    }

    public Long getRoomLifeMinutes() {
        return roomLifeMinutes;
    }

    public void setRoomLifeMinutes(Long roomLifeMinutes) {
        this.roomLifeMinutes = roomLifeMinutes;
    }

    public Long getRoomLifeWarningMinutes() {
        return roomLifeWarningMinutes;
    }

    public void setRoomLifeWarningMinutes(Long roomLifeWarningMinutes) {
        this.roomLifeWarningMinutes = roomLifeWarningMinutes;
    }

    public Long getMinimumWarmupDays() {
        return minimumWarmupDays;
    }

    public void setMinimumWarmupDays(Long minimumWarmupDays) {
        this.minimumWarmupDays = minimumWarmupDays;
    }

    public Long getRequalificationLimit() {
        return requalificationLimit;
    }

    public void setRequalificationLimit(Long requalificationLimit) {
        this.requalificationLimit = requalificationLimit;
    }

    public String getCureType() {
        return cureType;
    }

    public void setCureType(String cureType) {
        this.cureType = cureType;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getgItemMasterPk() {
        return gItemMasterPk;
    }

    public void setgItemMasterPk(long gItemMasterPk) {
        this.gItemMasterPk = gItemMasterPk;
    }

    public void setPlanningApprovalType(String planningApprovalType) {
        this.planningApprovalType = planningApprovalType;
    }

    public String getPlanningApprovalType() {
        return planningApprovalType;
    }

    public void setManufacturingPlanRequired(String manufacturingPlanRequired) {
        this.manufacturingPlanRequired = manufacturingPlanRequired;
    }

    public String getManufacturingPlanRequired() {
        return manufacturingPlanRequired;
    }
}

// LINT_TAG CF0F0A2B6C2CBEF9D3407E69005B2677F10BEAC316877728E03C29B488E15F0D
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
    private Long coolerLifeMinutes;
    private Long coolerLifeWarningMinutes;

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
}

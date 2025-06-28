// LINT_TAG E568866307ED9223A9F3E4C3249C161C5F3803A7EC34DB554967EBB66903DCF5
package com.tiptech.tipqadatamodel.domain;

public class GItemMasterExt extends DomainBase {

    private GItemMasterExtId gItemMasterExtId;

    private Long shelfLifeWarningDays;
    private Long shelfLifeDaysWip;
    private String temperatureControlledItem;
    private Long roomLifeMinutes;
    private Long roomLifeWarningMinutes;
    private Long minimumWarmupMinutes;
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
    private String tcmOverConsumptionVld;
    private String sendBuyerMatOverConsNotif;
    private String requireManufactureDate;
    private Long warnDaysPastManufacture;
    private String suppressMatAllocToHost;
    private Long lifeLimitDays;
    private String treatInventoryAsSingleItem;
    private String intervalControlledItem;
    private String availableForMtbfReporting;
    private Long matHandlingLifeMinutes;
    private Long matHandlingLifeWarnMinutes;
    private String autoGenSnWorkOrder;
    private String woSnSuffPattern;
    private String shelfLifeCalcDateType;

    private Long storageLifeDays;
    private Long handlingLifeMinutes;
    private Long handlingLifeWarningMinutes;

    public String getAvailableForMtbfReporting() {
        return availableForMtbfReporting;
    }

    public void setAvailableForMtbfReporting(String availableForMtbfReporting) {
        this.availableForMtbfReporting = availableForMtbfReporting;
    }

    public String getIntervalControlledItem() {
        return intervalControlledItem;
    }

    public void setIntervalControlledItem(String intervalControlledItem) {
        this.intervalControlledItem = intervalControlledItem;
    }

    public String getSuppressMatAllocToHost() {
        return suppressMatAllocToHost;
    }

    public void setSuppressMatAllocToHost(String suppressMatAllocToHost) {
        this.suppressMatAllocToHost = suppressMatAllocToHost;
    }

    public GItemMasterExt() {
        this.gItemMasterExtId = new GItemMasterExtId();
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

    public Long getMinimumWarmupMinutes() {
        return minimumWarmupMinutes;
    }

    public void setMinimumWarmupMinutes(Long minimumWarmupMinutes) {
        this.minimumWarmupMinutes = minimumWarmupMinutes;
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
        this.gItemMasterExtId.setPartNumber(partNumber);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.gItemMasterExtId.setBusinessUnit(businessUnit);
    }

    public long getgItemMasterPk() {
        return gItemMasterPk;
    }

    public void setgItemMasterPk(long gItemMasterPk) {
        this.gItemMasterPk = gItemMasterPk;
    }

    public String getPlanningApprovalType() {
        return planningApprovalType;
    }

    public void setPlanningApprovalType(String planningApprovalType) {
        this.planningApprovalType = planningApprovalType;
    }

    public String getManufacturingPlanRequired() {
        return manufacturingPlanRequired;
    }

    public void setManufacturingPlanRequired(String manufacturingPlanRequired) {
        this.manufacturingPlanRequired = manufacturingPlanRequired;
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

    public String getTcmOverConsumptionVld() {
        return tcmOverConsumptionVld;
    }

    public void setTcmOverConsumptionVld(String tcmOverConsumptionVld) {
        this.tcmOverConsumptionVld = tcmOverConsumptionVld;
    }

    public String getSendBuyerMatOverConsNotif() {
        return sendBuyerMatOverConsNotif;
    }

    public void setSendBuyerMatOverConsNotif(String sendBuyerMatOverConsNotif) {
        this.sendBuyerMatOverConsNotif = sendBuyerMatOverConsNotif;
    }

    public String getRequireManufactureDate() {
        return requireManufactureDate;
    }

    public void setRequireManufactureDate(String requireManufactureDate) {
        this.requireManufactureDate = requireManufactureDate;
    }

    public Long getWarnDaysPastManufacture() {
        return warnDaysPastManufacture;
    }

    public void setWarnDaysPastManufacture(Long warnDaysPastManufacture) {
        this.warnDaysPastManufacture = warnDaysPastManufacture;
    }

    public Long getLifeLimitDays() {
        return lifeLimitDays;
    }

    public void setLifeLimitDays(Long lifeLimitDays) {
        this.lifeLimitDays = lifeLimitDays;
    }

    public String getTreatInventoryAsSingleItem() {
        return treatInventoryAsSingleItem;
    }

    public void setTreatInventoryAsSingleItem(String treatInventoryAsSingleItem) {
        this.treatInventoryAsSingleItem = treatInventoryAsSingleItem;
    }

    public Long getMatHandlingLifeMinutes() {
        return matHandlingLifeMinutes;
    }

    public void setMatHandlingLifeMinutes(Long matHandlingLifeMinutes) {
        this.matHandlingLifeMinutes = matHandlingLifeMinutes;
    }

    public Long getMatHandlingLifeWarnMinutes() {
        return matHandlingLifeWarnMinutes;
    }

    public void setMatHandlingLifeWarnMinutes(Long matHandlingLifeWarnMinutes) {
        this.matHandlingLifeWarnMinutes = matHandlingLifeWarnMinutes;
    }

    public String getAutoGenSnWorkOrder() {
        return autoGenSnWorkOrder;
    }

    public void setAutoGenSnWorkOrder(String autoGenSnWorkOrder) {
        this.autoGenSnWorkOrder = autoGenSnWorkOrder;
    }

    public String getWoSnSuffPattern() {
        return woSnSuffPattern;
    }

    public void setWoSnSuffPattern(String woSnSuffPattern) {
        this.woSnSuffPattern = woSnSuffPattern;
    }



    public GItemMasterExtId getgItemMasterExtId() {
        return gItemMasterExtId;
    }

    public void setgItemMasterExtId(GItemMasterExtId gItemMasterExtId) {
        this.gItemMasterExtId = gItemMasterExtId;
        this.setPartNumber(this.gItemMasterExtId.getPartNumber());
        this.setBusinessUnit(this.gItemMasterExtId.getBusinessUnit());
    }

    public String getShelfLifeCalcDateType() {
        return shelfLifeCalcDateType;
    }

    public void setShelfLifeCalcDateType(String shelfLifeCalcDateType) {
        this.shelfLifeCalcDateType = shelfLifeCalcDateType;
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

    @Override
    public String toString() {
        return "GItemMasterExt{" + "shelfLifeWarningDays=" + shelfLifeWarningDays + ", shelfLifeDaysWip=" + shelfLifeDaysWip + ", temperatureControlledItem=" + temperatureControlledItem + ", roomLifeMinutes=" + roomLifeMinutes + ", roomLifeWarningMinutes=" + roomLifeWarningMinutes + ", minimumWarmupMinutes=" + minimumWarmupMinutes + ", requalificationLimit=" + requalificationLimit + ", cureType=" + cureType + ", partNumber=" + partNumber + ", businessUnit=" + businessUnit + ", gItemMasterPk=" + gItemMasterPk + ", planningApprovalType=" + planningApprovalType + ", manufacturingPlanRequired=" + manufacturingPlanRequired + ", traceByInventoryItemNumber=" + traceByInventoryItemNumber + ", coolerLifeMinutes=" + coolerLifeMinutes + ", coolerLifeWarningMinutes=" + coolerLifeWarningMinutes + ", tcmOverConsumptionVld=" + tcmOverConsumptionVld + ", sendBuyerMatOverConsNotif=" + sendBuyerMatOverConsNotif + ", requireManufactureDate=" + requireManufactureDate + ", warnDaysPastManufacture=" + warnDaysPastManufacture + ", suppressMatAllocToHost=" + suppressMatAllocToHost + '}';
    }


}

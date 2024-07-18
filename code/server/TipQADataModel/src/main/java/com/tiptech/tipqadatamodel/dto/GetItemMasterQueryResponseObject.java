// LINT_TAG DAD7DE62243BF2740EA92F91C9584ACC5934260090912131CC8D410D5C6317C1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class GetItemMasterQueryResponseObject {
    private long GItemMasterPk;
    private String partNumber;
    private String partDesc;
    private String commRefNum;
    private String partDesc2;
    private BigDecimal partStdCost;
    private String classCode;
    private String invCode;
    private String partBuyer;
    private String partPlanner;
    @JsonProperty("RStatus")
    private String RStatus;
    private String prodGroup;
    private String routeCodeSn;
    private Long shelfLife;
    private String patternNumber;
    private String tariffCode;
    private String partGroup;
    private String primaryLocation;
    private String factoryCode;
    private String partRevision;
    private String businessUnit;
    private String traceBySerialNumber;
    private String traceByLotCode;
    private String traceByDateCode;
    private String traceByReceiverNumber;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String unitOfMeasure;
    private String modelNumber;
    private String itemMake;
    private String itemBuy;
    private String inspRequired;
    private String riPlanningRequired;
    private String designAuthority;
    private String appliesToFracas;
    private String traceByHeatCode;
    private String traceByTraceCode;
    private String autoGenSerialNumber;
    private String startingSerialNumber;
    private String lastSerialNumberUsed;
    private String serialNumberUniqueness;
    private String partFamily;
    private String partCriticalityCode;
    private String itemCfeGfe;
    private String proprietary;
    private Long classKDefectLimit;
    private String countryCode;
    private String traceByUid;
    private String drawingNumber;
    private String traceByWorkOrder;
    private String configurationRequired;
    private Long excessiveReworkLimit;
    private Long excessiveDeliddingLimit;
    private String prvntWoCloseOpenIp;
    private String prvntWoCloseOpenNc;
    private String prvntWoCloseMissingConfig;
    private String prvntWoCloseIncompConfig;
    private String prvntWoCloseDeviceConfig;
    private String prvntWoCloseRoutedQty;
    private String endingSerialNumber;
    private String traceByShelfLife;
    private Long lifeCycleDuration;
    private String timeControlledItem;
    private String softwareRequired;
    private String hazmatControlled;
    private String msdsNumber;
    private String nationalStockNumber;
    private String partIsOnHold;
    private String itemType;
    private String softwareType;
    private String hostMrpType;
    private String hostOrganization;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date hostLastImportDate;
    private String lineReplaceableUnit;
    private String mslLevel;
    private String productSubgroup;
    private String released;
    private String cotsItem;
    private String promptCustSnInfo;
    private String manageByAssetNumber;
    private String customerReportable;
    private String externallyManaged;
    private String allowQtyGreaterThanOne;
    private Long routeNumber;
    private Long routingSequenceId;
    private String allowSnSpecialChars;
    private String allowDupLlForAQty;//Added for issue 31427.
    private Long allowDupLlForQty;//Added for issue 31427.
    private Long receivingOpportunityCount;
    private String dfltLocationAccept;
    // ext
    private Long shelfLifeWarningDays;
    private Long shelfLifeDaysWip;
    private String temperatureControlledItem;
    private Long roomLifeMinutes;
    private Long roomLifeWarningMinutes;
    private Long minimumWarmupMinutes;
    private Long requalificationLimit;
    private String cureType;
    private String planningApprovalType;
    private String manufacturingPlanRequired;
    private String traceByInventoryItemNumber;
    private Long coolerLifeMinutes;
    private Long coolerLifeWarningMinutes;
    private String tcmOverConsumptionVld;
    private String sendBuyerMatOverConsNotif;
    private String requireManufactureDate;
    private Long warnDaysPastManufacture;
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
    
     // Non db fields
     private boolean itemMakeBoolean;
     private boolean itemBuyBoolean;
     private boolean inspRequiredBoolean;
     private boolean riPlanningRequiredBoolean;
     private String itemTypeFullName;
     private String modelLoginId;
     private String suppressMatAllocToHost;
     private String partType;

    public String getIntervalControlledItem() {
        return intervalControlledItem;
    }

    public void setIntervalControlledItem(String intervalControlledItem) {
        this.intervalControlledItem = intervalControlledItem;
    }

    public String getAvailableForMtbfReporting() {
        return availableForMtbfReporting;
    }

    public void setAvailableForMtbfReporting(String availableForMtbfReporting) {
        this.availableForMtbfReporting = availableForMtbfReporting;
    }

    public String getSuppressMatAllocToHost() {
        return suppressMatAllocToHost;
    }

    public void setSuppressMatAllocToHost(String suppressMatAllocToHost) {
        this.suppressMatAllocToHost = suppressMatAllocToHost;
    }
     

    public String getModelLoginId() {
        return modelLoginId;
    }

    public void setModelLoginId(String modelLoginId) {
        this.modelLoginId = modelLoginId;
    }


    public GetItemMasterQueryResponseObject() {
    }
     
    public GetItemMasterQueryResponseObject(Object[] queryResult) {
//        this.partDesc2 = (queryResult[3] != null) ? ((BigDecimal)queryResult[3]).longValue() : 0;
        this.partNumber = (String)queryResult[0];
        this.partDesc = (String)queryResult[1];
        this.commRefNum = (String)queryResult[2];
        this.partDesc2 = (String)queryResult[3];
        this.partStdCost = queryResult[4] != null ? new BigDecimal( ( (Number) queryResult[4] ).toString() ) : BigDecimal.ZERO;
        this.classCode = (String)queryResult[5];
        this.invCode = (String)queryResult[6];
        this.partBuyer = (String)queryResult[7];
        this.partPlanner = (String)queryResult[8];
        this.RStatus = (String)queryResult[9];
        this.prodGroup = (String)queryResult[10];
        this.routeCodeSn = (String)queryResult[11];
        this.shelfLife = (queryResult[12] != null) ? ((BigDecimal)queryResult[12]).longValue() : null;
        this.patternNumber = (String)queryResult[13];
        this.tariffCode = (String)queryResult[14];
        this.partGroup = (String)queryResult[15];
        this.primaryLocation = (String)queryResult[16];
        this.factoryCode = (String)queryResult[17];
        this.partRevision = (String)queryResult[18];
        this.businessUnit = (String)queryResult[19];
        this.traceBySerialNumber = (String)queryResult[20];
        this.traceByLotCode = (String)queryResult[21];
        this.traceByDateCode = (String)queryResult[22];
        this.traceByReceiverNumber = (String)queryResult[23];
        this.whoModified = (String)queryResult[24];
        this.dateModified = (Date)queryResult[25];
        this.unitOfMeasure = (String)queryResult[26];
        this.modelNumber = (String)queryResult[27];
        this.itemMake = (String)queryResult[28];
        this.itemBuy = (String)queryResult[29];
        this.inspRequired = (String)queryResult[30];
        this.riPlanningRequired = (String)queryResult[31];
        this.designAuthority = (String)queryResult[32];
        this.appliesToFracas = (String)queryResult[33];
        this.traceByHeatCode = (String)queryResult[34];
        this.traceByTraceCode = (String)queryResult[35];
        this.autoGenSerialNumber = (String)queryResult[36];
        this.startingSerialNumber = (String)queryResult[37];
        this.lastSerialNumberUsed = (String)queryResult[38];
        this.serialNumberUniqueness = (String)queryResult[39];
        this.partFamily = (String)queryResult[40];
        this.partCriticalityCode = (String)queryResult[41];
        this.itemCfeGfe = (String)queryResult[42];
        this.proprietary = (String)queryResult[43];
        this.classKDefectLimit = (queryResult[44] != null) ? ((BigDecimal)queryResult[44]).longValue() : null;
        this.countryCode = (String)queryResult[45];
        this.traceByUid = (String)queryResult[46];
        this.drawingNumber = (String)queryResult[47];
        this.traceByWorkOrder = (String)queryResult[48];
        this.configurationRequired = (String)queryResult[49];
        this.excessiveReworkLimit = (queryResult[50] != null) ? ((BigDecimal)queryResult[50]).longValue() : null;
        this.excessiveDeliddingLimit = (queryResult[51] != null) ? ((BigDecimal)queryResult[51]).longValue() : null;
        this.prvntWoCloseOpenIp = (String)queryResult[52];
        this.prvntWoCloseOpenNc = (String)queryResult[53];
        this.prvntWoCloseMissingConfig = (String)queryResult[54];
        this.prvntWoCloseIncompConfig = (String)queryResult[55];
        this.prvntWoCloseDeviceConfig = (String)queryResult[56];
        this.prvntWoCloseRoutedQty = (String)queryResult[57];
        this.endingSerialNumber = (String)queryResult[58];
        this.traceByShelfLife = (String)queryResult[59];
        this.lifeCycleDuration = (queryResult[60] != null) ? ((BigDecimal)queryResult[60]).longValue() : null;
        this.timeControlledItem = (String)queryResult[61];
        this.softwareRequired = (String)queryResult[62];
        this.hazmatControlled = (String)queryResult[63];
        this.msdsNumber = (String)queryResult[64];
        this.nationalStockNumber = (String)queryResult[65];
        this.partIsOnHold = (String)queryResult[66];
        this.itemType = (String)queryResult[67];
        this.softwareType = (String)queryResult[68];
        this.hostMrpType = (String)queryResult[69];
        this.hostOrganization = (String)queryResult[70];
        this.hostLastImportDate = (Date)queryResult[71];
        this.lineReplaceableUnit = (String)queryResult[72];
        this.mslLevel = (String)queryResult[73];
        this.productSubgroup = (String)queryResult[74];
        this.released = (String)queryResult[75];
        this.cotsItem = (String)queryResult[76];
        this.promptCustSnInfo = (String)queryResult[77];
        this.manageByAssetNumber = (String)queryResult[78];
        this.customerReportable = (String)queryResult[79];
        this.externallyManaged = (String)queryResult[80];
        this.allowQtyGreaterThanOne = (String)queryResult[81];
        this.routeNumber = (queryResult[82] != null) ? ((BigDecimal)queryResult[82]).longValue() : null;
        this.routingSequenceId = (queryResult[83] != null) ? ((BigDecimal)queryResult[83]).longValue() : null;
        this.GItemMasterPk = (queryResult[84] != null) ? ((BigDecimal)queryResult[84]).longValue() : null;
        this.allowSnSpecialChars = (String)queryResult[85];
        this.allowDupLlForAQty = (String)queryResult[86];
        this.allowDupLlForQty = (queryResult[87] != null) ? ((BigDecimal)queryResult[87]).longValue() : null;
        this.receivingOpportunityCount = (queryResult[88] != null) ? ((BigDecimal)queryResult[88]).longValue() : null;
        this.dfltLocationAccept = (String)queryResult[89];
        this.partType = (String)queryResult[90];
        //ext fields
        this.shelfLifeWarningDays = (queryResult[91] != null) ? ((BigDecimal)queryResult[91]).longValue() : null;
        this.shelfLifeDaysWip = (queryResult[92] != null) ? ((BigDecimal)queryResult[92]).longValue() : null;
        this.temperatureControlledItem = (String)queryResult[93];
        this.roomLifeMinutes = (queryResult[94] != null) ? ((BigDecimal)queryResult[94]).longValue() : null;
        this.roomLifeWarningMinutes = (queryResult[95] != null) ? ((BigDecimal)queryResult[95]).longValue() : null;
        this.minimumWarmupMinutes = (queryResult[96] != null) ? ((BigDecimal)queryResult[96]).longValue() : null;
        this.requalificationLimit = (queryResult[97] != null) ? ((BigDecimal)queryResult[97]).longValue() : null;
        this.cureType = (String)queryResult[98];
        this.planningApprovalType = (String)queryResult[99];
        this.manufacturingPlanRequired = (String)queryResult[100];
        this.traceByInventoryItemNumber = (String)queryResult[101];
        this.coolerLifeMinutes = (queryResult[102] != null) ? ((BigDecimal)queryResult[102]).longValue() : null;
        this.coolerLifeWarningMinutes = (queryResult[103] != null) ? ((BigDecimal)queryResult[103]).longValue() : null;
        this.tcmOverConsumptionVld = (String)queryResult[104];
        this.sendBuyerMatOverConsNotif = (String)queryResult[105];
        this.requireManufactureDate = (String)queryResult[106];
        this.warnDaysPastManufacture = (queryResult[107] != null) ? ((BigDecimal)queryResult[107]).longValue() : null;
        this.suppressMatAllocToHost = (String)queryResult[108];
        this.lifeLimitDays = (queryResult[109] != null) ? ((BigDecimal)queryResult[109]).longValue() : 0;
        this.treatInventoryAsSingleItem = (String)queryResult[110];
        this.intervalControlledItem = (String)queryResult[111];
        this.availableForMtbfReporting = (String)queryResult[112];
        this.matHandlingLifeMinutes = (queryResult[113] != null) ? ((BigDecimal)queryResult[113]).longValue() : null;
        this.matHandlingLifeWarnMinutes = (queryResult[114] != null) ? ((BigDecimal)queryResult[114]).longValue() : null;
        this.autoGenSnWorkOrder = (String)queryResult[115];
        this.woSnSuffPattern = (String)queryResult[116];
        this.shelfLifeCalcDateType = (String)queryResult[117];
        this.storageLifeDays = (queryResult[118] != null) ? ((BigDecimal)queryResult[118]).longValue() : 0L;
        this.handlingLifeMinutes = (queryResult[119] != null) ? ((BigDecimal)queryResult[119]).longValue() : null;
        this.handlingLifeWarningMinutes = (queryResult[120] != null) ? ((BigDecimal)queryResult[120]).longValue() : null;

        // non db, fixed value (for now)
        this.modelLoginId = "xxx";
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
    }
     
    public long getGItemMasterPk() {
        return GItemMasterPk;
    }

    public void setGItemMasterPk(long GItemMasterPk) {
        this.GItemMasterPk = GItemMasterPk;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getPartDesc2() {
        return partDesc2;
    }

    public void setPartDesc2(String partDesc2) {
        this.partDesc2 = partDesc2;
    }

    public BigDecimal getPartStdCost() {
        return partStdCost;
    }

    public void setPartStdCost(BigDecimal partStdCost) {
        this.partStdCost = partStdCost;
    }

    public String getClassCode() {
        return classCode;
    }

    public void setClassCode(String classCode) {
        this.classCode = classCode;
    }

    public String getInvCode() {
        return invCode;
    }

    public void setInvCode(String invCode) {
        this.invCode = invCode;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getProdGroup() {
        return prodGroup;
    }

    public void setProdGroup(String prodGroup) {
        this.prodGroup = prodGroup;
    }

    public String getRouteCodeSn() {
        return routeCodeSn;
    }

    public void setRouteCodeSn(String routeCodeSn) {
        this.routeCodeSn = routeCodeSn;
    }

    public Long getShelfLife() {
        return shelfLife;
    }

    public void setShelfLife(Long shelfLife) {
        this.shelfLife = shelfLife;
    }

    public String getPatternNumber() {
        return patternNumber;
    }

    public void setPatternNumber(String patternNumber) {
        this.patternNumber = patternNumber;
    }

    public String getTariffCode() {
        return tariffCode;
    }

    public void setTariffCode(String tariffCode) {
        this.tariffCode = tariffCode;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getPrimaryLocation() {
        return primaryLocation;
    }

    public void setPrimaryLocation(String primaryLocation) {
        this.primaryLocation = primaryLocation;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTraceBySerialNumber() {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber(String traceBySerialNumber) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getTraceByLotCode() {
        return traceByLotCode;
    }

    public void setTraceByLotCode(String traceByLotCode) {
        this.traceByLotCode = traceByLotCode;
    }

    public String getTraceByDateCode() {
        return traceByDateCode;
    }

    public void setTraceByDateCode(String traceByDateCode) {
        this.traceByDateCode = traceByDateCode;
    }

    public String getTraceByReceiverNumber() {
        return traceByReceiverNumber;
    }

    public void setTraceByReceiverNumber(String traceByReceiverNumber) {
        this.traceByReceiverNumber = traceByReceiverNumber;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }

    public String getItemMake() {
        return itemMake;
    }

    public void setItemMake(String itemMake) {
        this.itemMake = itemMake;
    }

    public String getItemBuy() {
        return itemBuy;
    }

    public void setItemBuy(String itemBuy) {
        this.itemBuy = itemBuy;
    }

    public String getInspRequired() {
        return inspRequired;
    }

    public void setInspRequired(String inspRequired) {
        this.inspRequired = inspRequired;
    }

    public String getRiPlanningRequired() {
        return riPlanningRequired;
    }

    public void setRiPlanningRequired(String riPlanningRequired) {
        this.riPlanningRequired = riPlanningRequired;
    }

    public String getDesignAuthority() {
        return designAuthority;
    }

    public void setDesignAuthority(String designAuthority) {
        this.designAuthority = designAuthority;
    }

    public String getAppliesToFracas() {
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }

    public String getTraceByHeatCode() {
        return traceByHeatCode;
    }

    public void setTraceByHeatCode(String traceByHeatCode) {
        this.traceByHeatCode = traceByHeatCode;
    }

    public String getTraceByTraceCode() {
        return traceByTraceCode;
    }

    public void setTraceByTraceCode(String traceByTraceCode) {
        this.traceByTraceCode = traceByTraceCode;
    }

    public String getAutoGenSerialNumber() {
        return autoGenSerialNumber;
    }

    public void setAutoGenSerialNumber(String autoGenSerialNumber) {
        this.autoGenSerialNumber = autoGenSerialNumber;
    }

    public String getStartingSerialNumber() {
        return startingSerialNumber;
    }

    public void setStartingSerialNumber(String startingSerialNumber) {
        this.startingSerialNumber = startingSerialNumber;
    }

    public String getLastSerialNumberUsed() {
        return lastSerialNumberUsed;
    }

    public void setLastSerialNumberUsed(String lastSerialNumberUsed) {
        this.lastSerialNumberUsed = lastSerialNumberUsed;
    }

    public String getSerialNumberUniqueness() {
        return serialNumberUniqueness;
    }

    public void setSerialNumberUniqueness(String serialNumberUniqueness) {
        this.serialNumberUniqueness = serialNumberUniqueness;
    }

    public String getPartFamily() {
        return partFamily;
    }

    public void setPartFamily(String partFamily) {
        this.partFamily = partFamily;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getItemCfeGfe() {
        return itemCfeGfe;
    }

    public void setItemCfeGfe(String itemCfeGfe) {
        this.itemCfeGfe = itemCfeGfe;
    }

    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public Long getClassKDefectLimit() {
        return classKDefectLimit;
    }

    public void setClassKDefectLimit(Long classKDefectLimit) {
        this.classKDefectLimit = classKDefectLimit;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public String getTraceByUid() {
        return traceByUid;
    }

    public void setTraceByUid(String traceByUid) {
        this.traceByUid = traceByUid;
    }

    public String getDrawingNumber() {
        return drawingNumber;
    }

    public void setDrawingNumber(String drawingNumber) {
        this.drawingNumber = drawingNumber;
    }

    public String getTraceByWorkOrder() {
        return traceByWorkOrder;
    }

    public void setTraceByWorkOrder(String traceByWorkOrder) {
        this.traceByWorkOrder = traceByWorkOrder;
    }

    public String getConfigurationRequired() {
        return configurationRequired;
    }

    public void setConfigurationRequired(String configurationRequired) {
        this.configurationRequired = configurationRequired;
    }

    public Long getExcessiveReworkLimit() {
        return excessiveReworkLimit;
    }

    public void setExcessiveReworkLimit(Long excessiveReworkLimit) {
        this.excessiveReworkLimit = excessiveReworkLimit;
    }

    public Long getExcessiveDeliddingLimit() {
        return excessiveDeliddingLimit;
    }

    public void setExcessiveDeliddingLimit(Long excessiveDeliddingLimit) {
        this.excessiveDeliddingLimit = excessiveDeliddingLimit;
    }

    public String getPrvntWoCloseOpenIp() {
        return prvntWoCloseOpenIp;
    }

    public void setPrvntWoCloseOpenIp(String prvntWoCloseOpenIp) {
        this.prvntWoCloseOpenIp = prvntWoCloseOpenIp;
    }

    public String getPrvntWoCloseOpenNc() {
        return prvntWoCloseOpenNc;
    }

    public void setPrvntWoCloseOpenNc(String prvntWoCloseOpenNc) {
        this.prvntWoCloseOpenNc = prvntWoCloseOpenNc;
    }

    public String getPrvntWoCloseMissingConfig() {
        return prvntWoCloseMissingConfig;
    }

    public void setPrvntWoCloseMissingConfig(String prvntWoCloseMissingConfig) {
        this.prvntWoCloseMissingConfig = prvntWoCloseMissingConfig;
    }

    public String getPrvntWoCloseIncompConfig() {
        return prvntWoCloseIncompConfig;
    }

    public void setPrvntWoCloseIncompConfig(String prvntWoCloseIncompConfig) {
        this.prvntWoCloseIncompConfig = prvntWoCloseIncompConfig;
    }

    public String getPrvntWoCloseDeviceConfig() {
        return prvntWoCloseDeviceConfig;
    }

    public void setPrvntWoCloseDeviceConfig(String prvntWoCloseDeviceConfig) {
        this.prvntWoCloseDeviceConfig = prvntWoCloseDeviceConfig;
    }

    public String getPrvntWoCloseRoutedQty() {
        return prvntWoCloseRoutedQty;
    }

    public void setPrvntWoCloseRoutedQty(String prvntWoCloseRoutedQty) {
        this.prvntWoCloseRoutedQty = prvntWoCloseRoutedQty;
    }

    public String getEndingSerialNumber() {
        return endingSerialNumber;
    }

    public void setEndingSerialNumber(String endingSerialNumber) {
        this.endingSerialNumber = endingSerialNumber;
    }

    public String getTraceByShelfLife() {
        return traceByShelfLife;
    }

    public void setTraceByShelfLife(String traceByShelfLife) {
        this.traceByShelfLife = traceByShelfLife;
    }

    public Long getLifeCycleDuration() {
        return lifeCycleDuration;
    }

    public void setLifeCycleDuration(Long lifeCycleDuration) {
        this.lifeCycleDuration = lifeCycleDuration;
    }

    public String getTimeControlledItem() {
        return timeControlledItem;
    }

    public void setTimeControlledItem(String timeControlledItem) {
        this.timeControlledItem = timeControlledItem;
    }

    public String getSoftwareRequired() {
        return softwareRequired;
    }

    public void setSoftwareRequired(String softwareRequired) {
        this.softwareRequired = softwareRequired;
    }

    public String getHazmatControlled() {
        return hazmatControlled;
    }

    public void setHazmatControlled(String hazmatControlled) {
        this.hazmatControlled = hazmatControlled;
    }

    public String getMsdsNumber() {
        return msdsNumber;
    }

    public void setMsdsNumber(String msdsNumber) {
        this.msdsNumber = msdsNumber;
    }

    public String getNationalStockNumber() {
        return nationalStockNumber;
    }

    public void setNationalStockNumber(String nationalStockNumber) {
        this.nationalStockNumber = nationalStockNumber;
    }

    public String getPartIsOnHold() {
        return partIsOnHold;
    }

    public void setPartIsOnHold(String partIsOnHold) {
        this.partIsOnHold = partIsOnHold;
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public String getSoftwareType() {
        return softwareType;
    }

    public void setSoftwareType(String softwareType) {
        this.softwareType = softwareType;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public String getLineReplaceableUnit() {
        return lineReplaceableUnit;
    }

    public void setLineReplaceableUnit(String lineReplaceableUnit) {
        this.lineReplaceableUnit = lineReplaceableUnit;
    }

    public String getMslLevel() {
        return mslLevel;
    }

    public void setMslLevel(String mslLevel) {
        this.mslLevel = mslLevel;
    }

    public String getProductSubgroup() {
        return productSubgroup;
    }

    public void setProductSubgroup(String productSubgroup) {
        this.productSubgroup = productSubgroup;
    }

    public String getReleased() {
        return released;
    }

    public void setReleased(String released) {
        this.released = released;
    }

    public String getCotsItem() {
        return cotsItem;
    }

    public void setCotsItem(String cotsItem) {
        this.cotsItem = cotsItem;
    }

    public String getPromptCustSnInfo() {
        return promptCustSnInfo;
    }

    public void setPromptCustSnInfo(String promptCustSnInfo) {
        this.promptCustSnInfo = promptCustSnInfo;
    }

    public String getManageByAssetNumber() {
        return manageByAssetNumber;
    }

    public void setManageByAssetNumber(String manageByAssetNumber) {
        this.manageByAssetNumber = manageByAssetNumber;
    }

    public String getCustomerReportable() {
        return customerReportable;
    }

    public void setCustomerReportable(String customerReportable) {
        this.customerReportable = customerReportable;
    }

    public String getExternallyManaged() {
        return externallyManaged;
    }

    public void setExternallyManaged(String externallyManaged) {
        this.externallyManaged = externallyManaged;
    }

    public String getAllowQtyGreaterThanOne() {
        return allowQtyGreaterThanOne;
    }

    public void setAllowQtyGreaterThanOne(String allowQtyGreaterThanOne) {
        this.allowQtyGreaterThanOne = allowQtyGreaterThanOne;
    }

    public Long getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(Long routeNumber) {
        this.routeNumber = routeNumber;
    }

    public Long getRoutingSequenceId() {
        return routingSequenceId;
    }

    public void setRoutingSequenceId(Long routingSequenceId) {
        this.routingSequenceId = routingSequenceId;
    }

    public String getAllowSnSpecialChars() {
        return allowSnSpecialChars;
    }

    public void setAllowSnSpecialChars(String allowSnSpecialChars) {
        this.allowSnSpecialChars = allowSnSpecialChars;
    }

    public String getAllowDupLlForAQty() {
        return allowDupLlForAQty;
    }

    public void setAllowDupLlForAQty(String allowDupLlForAQty) {
        this.allowDupLlForAQty = allowDupLlForAQty;
    }

    public Long getAllowDupLlForQty() {
        return allowDupLlForQty;
    }

    public void setAllowDupLlForQty(Long allowDupLlForQty) {
        this.allowDupLlForQty = allowDupLlForQty;
    }

    public boolean isItemMakeBoolean() {
        return itemMakeBoolean;
    }

    public void setItemMakeBoolean(boolean itemMakeBoolean) {
        this.itemMakeBoolean = itemMakeBoolean;
    }

    public boolean isItemBuyBoolean() {
        return itemBuyBoolean;
    }

    public void setItemBuyBoolean(boolean itemBuyBoolean) {
        this.itemBuyBoolean = itemBuyBoolean;
    }

    public boolean isInspRequiredBoolean() {
        return inspRequiredBoolean;
    }

    public void setInspRequiredBoolean(boolean inspRequiredBoolean) {
        this.inspRequiredBoolean = inspRequiredBoolean;
    }

    public boolean isRiPlanningRequiredBoolean() {
        return riPlanningRequiredBoolean;
    }

    public void setRiPlanningRequiredBoolean(boolean riPlanningRequiredBoolean) {
        this.riPlanningRequiredBoolean = riPlanningRequiredBoolean;
    }

    public String getItemTypeFullName() {
        return itemTypeFullName;
    }

    public void setItemTypeFullName(String itemTypeFullName) {
        this.itemTypeFullName = itemTypeFullName;
    }

    public Long getReceivingOpportunityCount() {
        return receivingOpportunityCount;
    }

    public void setReceivingOpportunityCount(Long receivingOpportunityCount) {
        this.receivingOpportunityCount = receivingOpportunityCount;
    }

    public String getDfltLocationAccept() {
        return dfltLocationAccept;
    }

    public void setDfltLocationAccept(String dfltLocationAccept) {
        this.dfltLocationAccept = dfltLocationAccept;
    }

    @Override
    public String toString() {
        return "GetItemMasterQueryResponseObject{" + "GItemMasterPk=" + getGItemMasterPk() + ", partNumber=" + getPartNumber() + ", partDesc=" + getPartDesc() + ", commRefNum=" + getCommRefNum() + ", partDesc2=" + getPartDesc2() + ", partStdCost=" + getPartStdCost() + ", classCode=" + getClassCode() + ", invCode=" + getInvCode() + ", partBuyer=" + getPartBuyer() + ", partPlanner=" + getPartPlanner() + ", RStatus=" + getRStatus() + ", prodGroup=" + getProdGroup() + ", routeCodeSn=" + getRouteCodeSn() + ", shelfLife=" + getShelfLife() + ", patternNumber=" + getPatternNumber() + ", tariffCode=" + getTariffCode() + ", partGroup=" + getPartGroup() + ", primaryLocation=" + getPrimaryLocation() + ", factoryCode=" + getFactoryCode() + ", partRevision=" + getPartRevision() + ", businessUnit=" + getBusinessUnit() + ", traceBySerialNumber=" + getTraceBySerialNumber() + ", traceByLotCode=" + getTraceByLotCode() + ", traceByDateCode=" + getTraceByDateCode() + ", traceByReceiverNumber=" + getTraceByReceiverNumber() + ", whoModified=" + getWhoModified() + ", dateModified=" + getDateModified() + ", unitOfMeasure=" + getUnitOfMeasure() + ", modelNumber=" + getModelNumber() + ", itemMake=" + getItemMake() + ", itemBuy=" + getItemBuy() + ", inspRequired=" + getInspRequired() + ", riPlanningRequired=" + getRiPlanningRequired() + ", designAuthority=" + getDesignAuthority() + ", appliesToFracas=" + getAppliesToFracas() + ", traceByHeatCode=" + getTraceByHeatCode() + ", traceByTraceCode=" + getTraceByTraceCode() + ", autoGenSerialNumber=" + getAutoGenSerialNumber() + ", startingSerialNumber=" + getStartingSerialNumber() + ", lastSerialNumberUsed=" + getLastSerialNumberUsed() + ", serialNumberUniqueness=" + getSerialNumberUniqueness() + ", partFamily=" + getPartFamily() + ", partCriticalityCode=" + getPartCriticalityCode() + ", itemCfeGfe=" + getItemCfeGfe() + ", proprietary=" + getProprietary() + ", classKDefectLimit=" + getClassKDefectLimit() + ", countryCode=" + getCountryCode() + ", traceByUid=" + getTraceByUid() + ", drawingNumber=" + getDrawingNumber() + ", traceByWorkOrder=" + getTraceByWorkOrder() + ", configurationRequired=" + getConfigurationRequired() + ", excessiveReworkLimit=" + getExcessiveReworkLimit() + ", excessiveDeliddingLimit=" + getExcessiveDeliddingLimit() + ", prvntWoCloseOpenIp=" + getPrvntWoCloseOpenIp() + ", prvntWoCloseOpenNc=" + getPrvntWoCloseOpenNc() + ", prvntWoCloseMissingConfig=" + getPrvntWoCloseMissingConfig() + ", prvntWoCloseIncompConfig=" + getPrvntWoCloseIncompConfig() + ", prvntWoCloseDeviceConfig=" + getPrvntWoCloseDeviceConfig() + ", prvntWoCloseRoutedQty=" + getPrvntWoCloseRoutedQty() + ", endingSerialNumber=" + getEndingSerialNumber() + ", traceByShelfLife=" + getTraceByShelfLife() + ", lifeCycleDuration=" + getLifeCycleDuration() + ", timeControlledItem=" + getTimeControlledItem() + ", softwareRequired=" + getSoftwareRequired() + ", hazmatControlled=" + getHazmatControlled() + ", msdsNumber=" + getMsdsNumber() + ", nationalStockNumber=" + getNationalStockNumber() + ", partIsOnHold=" + getPartIsOnHold() + ", itemType=" + getItemType() + ", softwareType=" + getSoftwareType() + ", hostMrpType=" + getHostMrpType() + ", hostOrganization=" + getHostOrganization() + ", hostLastImportDate=" + getHostLastImportDate() + ", lineReplaceableUnit=" + getLineReplaceableUnit() + ", mslLevel=" + getMslLevel() + ", productSubgroup=" + getProductSubgroup() + ", released=" + getReleased() + ", cotsItem=" + getCotsItem() + ", promptCustSnInfo=" + getPromptCustSnInfo() + ", manageByAssetNumber=" + getManageByAssetNumber() + ", customerReportable=" + getCustomerReportable() + ", externallyManaged=" + getExternallyManaged() + ", allowQtyGreaterThanOne=" + getAllowQtyGreaterThanOne() + ", routeNumber=" + getRouteNumber() + ", routingSequenceId=" + getRoutingSequenceId() + ", allowSnSpecialChars=" + getAllowSnSpecialChars() + ", allowDupLlForAQty=" + getAllowDupLlForAQty() + ", allowDupLlForQty=" + getAllowDupLlForQty() + ", receivingOpportunityCount=" + getReceivingOpportunityCount() + ", itemMakeBoolean=" + isItemMakeBoolean() + ", itemBuyBoolean=" + isItemBuyBoolean() + ", inspRequiredBoolean=" + isInspRequiredBoolean() + ", riPlanningRequiredBoolean=" + isRiPlanningRequiredBoolean() + ", itemTypeFullName=" + getItemTypeFullName() + ", modelLoginId=" + getModelLoginId() + '}';
    }

    public String getCureType() {
        return cureType;
    }

    public void setCureType(String cureType) {
        this.cureType = cureType;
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

    public Long getShelfLifeDaysWip() {
        return shelfLifeDaysWip;
    }

    public void setShelfLifeDaysWip(Long shelfLifeDaysWip) {
        this.shelfLifeDaysWip = shelfLifeDaysWip;
    }

    public Long getShelfLifeWarningDays() {
        return shelfLifeWarningDays;
    }

    public void setShelfLifeWarningDays(Long shelfLifeWarningDays) {
        this.shelfLifeWarningDays = shelfLifeWarningDays;
    }

    public String getTemperatureControlledItem() {
        return temperatureControlledItem;
    }

    public void setTemperatureControlledItem(String temperatureControlledItem) {
        this.temperatureControlledItem = temperatureControlledItem;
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

    public String getPartType() {
        return partType;
    }

    public void setPartType(String partType) {
        this.partType = partType;
    }
}

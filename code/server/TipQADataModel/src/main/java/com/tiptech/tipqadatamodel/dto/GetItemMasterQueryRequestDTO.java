// LINT_TAG C76A4609FDC17A2CB935638DA4AB414085EF22B6B0DF4D6F0DE4F57449321CF7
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
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.Date;
import java.util.Map;

/**
 *
 * @author Dhaivat
 */
public class GetItemMasterQueryRequestDTO extends BaseRequestDTO{

    @JsonProperty("RStatus")
    private String RStatus;
    private String partNumber;
    private String partDesc;
    private String commRefNum;
    private String partDesc2;
    private BigDecimal partStdCost;
    private String classCode;
    private String invCode;
    private String partBuyer;
    private String partPlanner;
    private String prodGroup;
    private String routeCodeSn;
    private Long shelfLife;
    private String patternNumber;
    private String tariffCode;
    private String partGroup;
    private String primaryLocation;
    private String factoryCode;
    private String partRevision;
    private String traceBySerialNumber;
    private String traceByLotCode;
    private String traceByDateCode;
    private String traceByReceiverNumber;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModifiedFrom;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModifiedTo;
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
    private String autoGenSnOff;
    private String autoGenSnScreen;
    private String autoGenSnInterface;
    private String startingSerialNumber;
    private String lastSerialNumberUsed;
    private String serialNumUniqnessPn;
    private String serialNumUniqnessSn;
    private String serialNumUniqnessFamily;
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
    private String itemTypeEng;
    private String itemTypeManf;
    private String itemTypePhantom;
    private String itemTypeRepair;
    private String softwareTypeNa;
    private String softwareTypeCsc;
    private String softwareTypeCsci;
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
    private String supplierPartNumber;
    private String mfgPartNumber;
    private String endUsePartModelNumberLoginId;
    private String emailReceipt;
    @Getter
    @Setter
    private Long maxRecordCount;
    private String traceByInventoryItemNumber;
    private String suppressMatAllocToHost;
    private String temperatureControlledItem;
    private Long shelfLifeWip;
    private Long roomLifeMinutes;
    private Long coolerLifeMinutes;
    private Long requalificationLimit;
    private String cureType;
    private String intervalControlledItem;
    private String availableForMtbfReporting;
    private Long matHandlingLifeMinutes;
    private String segmentName;
    private Long handlingLifeMinutes;
    private Long storageLifeDays;
    private String partType;
    private Long skipRows;
    private Long takeRows;
    private Boolean requireTotalCount;
    private Map<String, String> loadOptions;
    private Boolean exportingData;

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

    public GetItemMasterQueryRequestDTO() {
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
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

    public Date getDateModifiedFrom() {
        return dateModifiedFrom;
    }

    public void setDateModifiedFrom(Date dateModifiedFrom) {
        this.dateModifiedFrom = dateModifiedFrom;
    }

    public Date getDateModifiedTo() {
        return dateModifiedTo;
    }

    public void setDateModifiedTo(Date dateModifiedTo) {
        this.dateModifiedTo = dateModifiedTo;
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

    public String getAutoGenSnOff() {
        return autoGenSnOff;
    }

    public void setAutoGenSnOff(String autoGenSnOff) {
        this.autoGenSnOff = autoGenSnOff;
    }

    public String getAutoGenSnScreen() {
        return autoGenSnScreen;
    }

    public void setAutoGenSnScreen(String autoGenSnScreen) {
        this.autoGenSnScreen = autoGenSnScreen;
    }

    public String getAutoGenSnInterface() {
        return autoGenSnInterface;
    }

    public void setAutoGenSnInterface(String autoGenSnInterface) {
        this.autoGenSnInterface = autoGenSnInterface;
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

    public String getSerialNumUniqnessPn() {
        return serialNumUniqnessPn;
    }

    public void setSerialNumUniqnessPn(String serialNumUniqnessPn) {
        this.serialNumUniqnessPn = serialNumUniqnessPn;
    }

    public String getSerialNumUniqnessSn() {
        return serialNumUniqnessSn;
    }

    public void setSerialNumUniqnessSn(String serialNumUniqnessSn) {
        this.serialNumUniqnessSn = serialNumUniqnessSn;
    }

    public String getSerialNumUniqnessFamily() {
        return serialNumUniqnessFamily;
    }

    public void setSerialNumUniqnessFamily(String serialNumUniqnessFamily) {
        this.serialNumUniqnessFamily = serialNumUniqnessFamily;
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

    public String getItemTypeEng() {
        return itemTypeEng;
    }

    public void setItemTypeEng(String itemTypeEng) {
        this.itemTypeEng = itemTypeEng;
    }

    public String getItemTypeManf() {
        return itemTypeManf;
    }

    public void setItemTypeManf(String itemTypeManf) {
        this.itemTypeManf = itemTypeManf;
    }

    public String getItemTypePhantom() {
        return itemTypePhantom;
    }

    public void setItemTypePhantom(String itemTypePhantom) {
        this.itemTypePhantom = itemTypePhantom;
    }

    public String getItemTypeRepair() {
        return itemTypeRepair;
    }

    public void setItemTypeRepair(String itemTypeRepair) {
        this.itemTypeRepair = itemTypeRepair;
    }



    public String getSoftwareTypeNa() {
        return softwareTypeNa;
    }

    public void setSoftwareTypeNa(String softwareTypeNa) {
        this.softwareTypeNa = softwareTypeNa;
    }

    public String getSoftwareTypeCsc() {
        return softwareTypeCsc;
    }

    public void setSoftwareTypeCsc(String softwareTypeCsc) {
        this.softwareTypeCsc = softwareTypeCsc;
    }

    public String getSoftwareTypeCsci() {
        return softwareTypeCsci;
    }

    public void setSoftwareTypeCsci(String softwareTypeCsci) {
        this.softwareTypeCsci = softwareTypeCsci;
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

    public Long getReceivingOpportunityCount() {
        return receivingOpportunityCount;
    }

    public void setReceivingOpportunityCount(Long receivingOpportunityCount) {
        this.receivingOpportunityCount = receivingOpportunityCount;
    }

    public String getSupplierPartNumber() {
        return supplierPartNumber;
    }

    public void setSupplierPartNumber(String supplierPartNumber) {
        this.supplierPartNumber = supplierPartNumber;
    }

    public String getMfgPartNumber() {
        return mfgPartNumber;
    }

    public void setMfgPartNumber(String mfgPartNumber) {
        this.mfgPartNumber = mfgPartNumber;
    }

    public String getEndUsePartModelNumberLoginId() {
        return endUsePartModelNumberLoginId;
    }

    public void setEndUsePartModelNumberLoginId(String endUsePartModelNumberLoginId) {
        this.endUsePartModelNumberLoginId = endUsePartModelNumberLoginId;
    }

    public String getEmailReceipt() {
        return emailReceipt;
    }

    public void setEmailReceipt(String emailReceipt) {
        this.emailReceipt = emailReceipt;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getTemperatureControlledItem() {
        return temperatureControlledItem;
    }

    public void setTemperatureControlledItem(String temperatureControlledItem) {
        this.temperatureControlledItem = temperatureControlledItem;
    }

    public Long getShelfLifeWip() {
        return shelfLifeWip;
    }

    public void setShelfLifeWip(Long shelfLifeWip) {
        this.shelfLifeWip = shelfLifeWip;
    }

    public Long getRoomLifeMinutes() {
        return roomLifeMinutes;
    }

    public void setRoomLifeMinutes(Long roomLifeMinutes) {
        this.roomLifeMinutes = roomLifeMinutes;
    }

    public Long getCoolerLifeMinutes() {
        return coolerLifeMinutes;
    }

    public void setCoolerLifeMinutes(Long coolerLifeMinutes) {
        this.coolerLifeMinutes = coolerLifeMinutes;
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

    public Long getMatHandlingLifeMinutes() {
        return matHandlingLifeMinutes;
    }

    public void setMatHandlingLifeMinutes(Long matHandlingLifeMinutes) {
        this.matHandlingLifeMinutes = matHandlingLifeMinutes;
    }

    public String getSegmentName() {
        return segmentName;
    }

    public void setSegmentName(String segmentName) {
        this.segmentName = segmentName;
    }

    public Long getHandlingLifeMinutes() {
        return handlingLifeMinutes;
    }

    public void setHandlingLifeMinutes(Long handlingLifeMinutes) {
        this.handlingLifeMinutes = handlingLifeMinutes;
    }

    public Long getStorageLifeDays() {
        return storageLifeDays;
    }

    public void setStorageLifeDays(Long storageLifeDays) {
        this.storageLifeDays = storageLifeDays;
    }

    public String getPartType() {
        return partType;
    }

    public void setPartType(String partType) {
        this.partType = partType;
    }

    public Long getSkipRows() {
        return skipRows;
    }

    public void setSkipRows(Long skipRows) {
        this.skipRows = skipRows;
    }

    public Long getTakeRows() {
        return takeRows;
    }

    public void setTakeRows(Long takeRows) {
        this.takeRows = takeRows;
    }

    public Boolean getRequireTotalCount() {
        return requireTotalCount;
    }

    public void setRequireTotalCount(Boolean requireTotalCount) {
        this.requireTotalCount = requireTotalCount;
    }

    public Map<String, String> getLoadOptions() {
        return loadOptions;
    }

    public void setLoadOptions(Map<String, String> loadOptions) {
        this.loadOptions = loadOptions;
    }

    @Override
    public String toString() {
        return "GetItemMasterQueryRequestDTO{" + "RStatus=" + RStatus + ", partNumber=" + partNumber + ", partDesc=" + partDesc + ", commRefNum=" + commRefNum + ", partDesc2=" + partDesc2 + ", partStdCost=" + partStdCost + ", classCode=" + classCode + ", invCode=" + invCode + ", partBuyer=" + partBuyer + ", partPlanner=" + partPlanner + ", prodGroup=" + prodGroup + ", routeCodeSn=" + routeCodeSn + ", shelfLife=" + shelfLife + ", patternNumber=" + patternNumber + ", tariffCode=" + tariffCode + ", partGroup=" + partGroup + ", primaryLocation=" + primaryLocation + ", factoryCode=" + factoryCode + ", partRevision=" + partRevision + ", traceBySerialNumber=" + traceBySerialNumber + ", traceByLotCode=" + traceByLotCode + ", traceByDateCode=" + traceByDateCode + ", traceByReceiverNumber=" + traceByReceiverNumber + ", whoModified=" + whoModified + ", dateModifiedFrom=" + dateModifiedFrom + ", dateModifiedTo=" + dateModifiedTo +", unitOfMeasure=" + unitOfMeasure + ", modelNumber=" + modelNumber + ", itemMake=" + itemMake + ", itemBuy=" + itemBuy + ", inspRequired=" + inspRequired + ", riPlanningRequired=" + riPlanningRequired + ", designAuthority=" + designAuthority + ", appliesToFracas=" + appliesToFracas + ", traceByHeatCode=" + traceByHeatCode + ", traceByTraceCode=" + traceByTraceCode + ", autoGenSnOff=" + autoGenSnOff + ", autoGenSnScreen=" + autoGenSnScreen + ", autoGenSnInterface=" + autoGenSnInterface + ", startingSerialNumber=" + startingSerialNumber + ", lastSerialNumberUsed=" + lastSerialNumberUsed + ", serialNumUniqnessPn=" + serialNumUniqnessPn + ", serialNumUniqnessSn=" + serialNumUniqnessSn + ", serialNumUniqnessFamily=" + serialNumUniqnessFamily + ", partFamily=" + partFamily + ", partCriticalityCode=" + partCriticalityCode + ", itemCfeGfe=" + itemCfeGfe + ", proprietary=" + proprietary + ", classKDefectLimit=" + classKDefectLimit + ", countryCode=" + countryCode + ", traceByUid=" + traceByUid + ", drawingNumber=" + drawingNumber + ", traceByWorkOrder=" + traceByWorkOrder + ", configurationRequired=" + configurationRequired + ", excessiveReworkLimit=" + excessiveReworkLimit + ", excessiveDeliddingLimit=" + excessiveDeliddingLimit + ", prvntWoCloseOpenIp=" + prvntWoCloseOpenIp + ", prvntWoCloseOpenNc=" + prvntWoCloseOpenNc + ", prvntWoCloseMissingConfig=" + prvntWoCloseMissingConfig + ", prvntWoCloseIncompConfig=" + prvntWoCloseIncompConfig + ", prvntWoCloseDeviceConfig=" + prvntWoCloseDeviceConfig + ", prvntWoCloseRoutedQty=" + prvntWoCloseRoutedQty + ", endingSerialNumber=" + endingSerialNumber + ", traceByShelfLife=" + traceByShelfLife + ", lifeCycleDuration=" + lifeCycleDuration + ", timeControlledItem=" + timeControlledItem + ", softwareRequired=" + softwareRequired + ", hazmatControlled=" + hazmatControlled + ", msdsNumber=" + msdsNumber + ", nationalStockNumber=" + nationalStockNumber + ", partIsOnHold=" + partIsOnHold + ", itemTypeEng=" + itemTypeEng + ", itemTypeManf=" + itemTypeManf + ", itemTypePhantom=" + itemTypePhantom + ", itemTypeRepair=" + itemTypeRepair + ", softwareTypeNa=" + softwareTypeNa + ", softwareTypeCsc=" + softwareTypeCsc + ", softwareTypeCsci=" + softwareTypeCsci + ", hostMrpType=" + hostMrpType + ", hostOrganization=" + hostOrganization + ", hostLastImportDate=" + hostLastImportDate + ", lineReplaceableUnit=" + lineReplaceableUnit + ", mslLevel=" + mslLevel + ", productSubgroup=" + productSubgroup + ", released=" + released + ", cotsItem=" + cotsItem + ", promptCustSnInfo=" + promptCustSnInfo + ", manageByAssetNumber=" + manageByAssetNumber + ", customerReportable=" + customerReportable + ", externallyManaged=" + externallyManaged + ", allowQtyGreaterThanOne=" + allowQtyGreaterThanOne + ", routeNumber=" + routeNumber + ", routingSequenceId=" + routingSequenceId + ", allowSnSpecialChars=" + allowSnSpecialChars + ", allowDupLlForAQty=" + allowDupLlForAQty + ", allowDupLlForQty=" + allowDupLlForQty + ", receivingOpportunityCount=" + receivingOpportunityCount + ", supplierPartNumber=" + supplierPartNumber + ", mfgPartNumber=" + mfgPartNumber + ", endUsePartModelNumberLoginId=" + endUsePartModelNumberLoginId + ", emailReceipt=" + emailReceipt + '}';
    }

    public Boolean getExportingData() {
        return exportingData;
    }

    public void setExportingData(Boolean exportingData) {
        this.exportingData = exportingData;
    }
    
}

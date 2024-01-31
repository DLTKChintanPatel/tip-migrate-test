// LINT_TAG BF05FD4354863E579858CC20758BC4B3068A17712391815BEB460302E33ECD0E
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.TraceableCustomData;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import java.util.Map;

public class LowerLevelResponseDTO extends BaseDTO {

    // from SnLowerLevel
    private long snLowerLevelPk;
    private long llUlsn;
    private String llSerialNumber;
    private String llPartNumber;
    private String llCustCode;
    private long llsn;
    private String llPartRevision;
    private BigDecimal ulRev;
    private Long risn;
    private Long llCustMtsn;
    private String llRefDesignator;
    private String businessUnit;
    private long llOrder;
    private long attachmentGrp;
    private String lotCode;
    private String dateCode;
    private String receiverNumber;
    private String traceBySerialNumber;
    private String traceByLotCode;
    private String traceByDateCode;
    private String traceByReceiverNumber;
    private String heatCode;
    private String traceCode;
    private String traceByHeatCode;
    private String traceByTraceCode;
    private String uidConfirmed;
    @JsonSerialize( using = JsonDateSerializer.class )
    @JsonDeserialize( using = JsonDateDeserializer.class )
    private Date dateConfirmed;
    private String whoConfirmed;
    private String storedUid;
    private BigDecimal llQuantity;
    private String llQtyType;
    private String llComponentFindNumber;
    private Long llComponentLnNumber;
    private String llComponentType;
    private String llMakeBuy;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date llEffectStartDate;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date llEffectEndDate;
    private String llComponentRelease;
    @JsonSerialize( using = UTCDateSerializer.class )
    @JsonDeserialize( using = UTCDateDeserializer.class )
    private Date llComponentReleaseDate;
    private String llComponentBomConfigId;
    private String traceByUid;
    private String rawUid;
    private String concatenatedUid;
    private String traceByWorkOrder;
    private String workOrder;
    private String llDesignRevision;
    private String allowRevDifference;
    private String traceByShelfLife;
    private Long lifeCycleDuration;
    private String timeControlledItem;
    private String softwareRequired;
    private String itemType;
    private String softwareType;
    private String softwareCscName;
    private String softwareVersion;
    private String removedLlSerialNumber;
    private String buildComment;
    private String lineReplaceableUnit;
    private long componentId;
    private long componentRev;
    private String whoModified;
    private Date dateModified;
    private String qaConfirmed;
    private Date dateQaConfirmed;
    private String whoQaConfirmed;
    private String drawingRev;
    private String drawingNumber;
    private String supplier;
    private Long faiNumber;
    private String customerReportable;
    private String llPartPlanner;
    private String phantomNextAssembly;
    private String ecpNumber;
    private Long stepOrder;
    private Long stepOrderSub;
    private BigDecimal issuedQuantity;
    private String llSupplyType;

    // from sn_trans_curr
//    private String operationCode;
//    private Long stepOrder;
//    private Long stepOrderSub;

    // from GItemMaster
    private String partDesc;
    private BigDecimal totalQuantity;
    private String partCriticality;
    private String externallyManaged;

    // pick lists
    private BigDecimal totalIssuedQuantity;
    private List<String> serialNumList;
    private List<String> lotCodeList;
    private List<String> dateCodeList;
    private List<String> heatCodeList;

    // flags
    private boolean isDeleted;
    private boolean isModified;
    private boolean isInserted;
    
    //From snLowerLevelExt
    private String container;
    private String inventoryItemNumber;
    private String traceByInventoryItemNumber;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date shelfLifeExpiration;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date shelfLifeWipExpiration;
    private Long cureStepOrder;
    private Long cureSubStepOrder;
    
    //From gItemMasterExt
    private String tcmOverConsumptionValid;
    private String temperatureControlledItem;
    private String suppressMatAllocToHost;
    private String treatInventoryAsSingleItem;

    //From WO Operation Step
    private boolean alterOperation;

    // Custom Element Data
    private Map<Long, TraceableCustomData> customElementDataMap;

    public LowerLevelResponseDTO() {

    }

    public LowerLevelResponseDTO ( Object[] queryResult ) {
        this.llUlsn = queryResult[0] != null ? ( (BigDecimal) queryResult[0] ).longValue() : 0L;
        this.llSerialNumber = (String) queryResult[1];
        this.llPartNumber = (String) queryResult[2];
        this.llCustCode = (String) queryResult[3];
        this.llsn = queryResult[4] != null ? ( (BigDecimal) queryResult[4] ).longValue() : 0L;
        this.llPartRevision = (String) queryResult[5];
        this.ulRev = (BigDecimal) queryResult[6];
        this.risn = queryResult[7] != null ? ( (BigDecimal) queryResult[7] ).longValue() : 0L;
        this.llCustMtsn = queryResult[8] != null ? ( (BigDecimal) queryResult[8] ).longValue() : 0L;
        this.llRefDesignator = (String) queryResult[9];
        this.businessUnit = (String) queryResult[10];
        this.llOrder = queryResult[11] != null ? ( (BigDecimal) queryResult[11] ).longValue() : 0L;
        this.attachmentGrp = queryResult[12] != null ? ( (BigDecimal) queryResult[12] ).longValue() : 0L;
        this.lotCode = (String) queryResult[13];
        this.dateCode = (String) queryResult[14];
        this.receiverNumber = (String) queryResult[15];
        this.traceBySerialNumber = (String) queryResult[16];
        this.traceByLotCode = (String) queryResult[17];
        this.traceByDateCode = (String) queryResult[18];
        this.traceByReceiverNumber = (String) queryResult[19];
        this.heatCode = (String) queryResult[20];
        this.traceCode = (String) queryResult[21];
        this.traceByHeatCode = (String) queryResult[22];
        this.traceByTraceCode = (String) queryResult[23];
        this.uidConfirmed = (String) queryResult[24];
        this.dateConfirmed = (Date) queryResult[25];
        this.whoConfirmed = (String) queryResult[26];
        this.storedUid = (String) queryResult[27];
        this.llQuantity = queryResult[28] != null ? new BigDecimal( ( (Number) queryResult[28] ).toString() ) : null;
        this.llQtyType = (String) queryResult[29];
        this.llComponentFindNumber = (String) queryResult[30];
        this.llComponentLnNumber = queryResult[31] != null ? ( (BigDecimal) queryResult[31] ).longValue() : 0L;
        this.llComponentType = (String) queryResult[32];
        this.llMakeBuy = (String) queryResult[33];
        this.llEffectStartDate = (Date) queryResult[34];
        this.llEffectEndDate = (Date) queryResult[35];
        this.llComponentRelease = (String) queryResult[36];
        this.llComponentReleaseDate = (Date) queryResult[37];
        this.llComponentBomConfigId = (String) queryResult[38];
        this.traceByUid = (String) queryResult[39];
        this.rawUid = (String) queryResult[40];
        this.concatenatedUid = (String) queryResult[41];
        this.traceByWorkOrder = (String) queryResult[42];
        this.workOrder = (String) queryResult[43];
        this.llDesignRevision = (String) queryResult[44];
        this.allowRevDifference = (String) queryResult[45];
        this.traceByShelfLife = (String) queryResult[46];
        this.lifeCycleDuration = queryResult[47] != null ? ( (BigDecimal) queryResult[47] ).longValue() : 0L;
        this.timeControlledItem = (String) queryResult[48];
        this.softwareRequired = (String) queryResult[49];
        this.itemType = (String) queryResult[50];
        this.softwareType = (String) queryResult[51];
        this.softwareCscName = (String) queryResult[52];
        this.softwareVersion = (String) queryResult[53];
        this.removedLlSerialNumber = (String) queryResult[54];
        this.buildComment = (String) queryResult[55];
        this.lineReplaceableUnit = (String) queryResult[56];
        this.componentId = queryResult[57] != null ? ( (BigDecimal) queryResult[57] ).longValue() : 0L;
        this.componentRev = queryResult[58] != null ? ( (BigDecimal) queryResult[58] ).longValue() : 0L;
        this.whoModified = (String) queryResult[59];
        this.dateModified = (Date) queryResult[60];
        this.qaConfirmed = (String) queryResult[61];
        this.dateQaConfirmed = (Date) queryResult[62];
        this.whoQaConfirmed = (String) queryResult[63];
        this.drawingRev = (String) queryResult[64];
        this.drawingNumber = (String) queryResult[65];
        this.supplier = (String) queryResult[66];
        this.faiNumber = queryResult[67] != null ? ( (BigDecimal) queryResult[67] ).longValue() : 0L;
        this.customerReportable = (String) queryResult[68];
        this.llPartPlanner = (String) queryResult[69];
        this.phantomNextAssembly = (String) queryResult[70];
        this.ecpNumber = (String) queryResult[71];
        this.snLowerLevelPk = queryResult[72] != null ? ( (BigDecimal) queryResult[72] ).longValue() : 0L;
        this.partDesc = (String) queryResult[73];
        this.totalQuantity = queryResult[74] != null ? new BigDecimal( ( (Number) queryResult[74] ).toString() ) : null;
        this.container = (String) queryResult[75];
        this.inventoryItemNumber = (String) queryResult[76];
        this.traceByInventoryItemNumber = (String) queryResult[77];
        this.shelfLifeExpiration = (Date) queryResult[78];
        this.shelfLifeWipExpiration = (Date) queryResult[79];
        this.partCriticality = (String) queryResult[80];
        this.externallyManaged = (String) queryResult[81];
//        this.operationCode = (String) queryResult[77];
        this.stepOrder = queryResult[82] != null ? ((BigDecimal) queryResult[82]).longValue() : null;
        this.stepOrderSub = queryResult[83] != null ? ((BigDecimal) queryResult[83]).longValue() : null;
        this.tcmOverConsumptionValid = (String) queryResult[84];
        this.temperatureControlledItem = (String) queryResult[85];
        this.totalIssuedQuantity = queryResult[86] != null ? (BigDecimal) queryResult[86] : null;
        this.issuedQuantity = queryResult[87] != null ? (BigDecimal) queryResult[87] : null;
        this.suppressMatAllocToHost = (String) queryResult[88];
        this.cureStepOrder = queryResult[89] != null ? ((Number) queryResult[89]).longValue() : null;
        this.cureSubStepOrder = queryResult[90] != null ? ((Number) queryResult[90]).longValue() : null;
        this.llSupplyType = queryResult[91] != null ? queryResult[91].toString() : null;
        this.treatInventoryAsSingleItem = queryResult[92] != null ? queryResult[92].toString() : null;
        this.isDeleted = false;
        this.isModified = false;
        this.isInserted = false;
    }

    public long getSnLowerLevelPk () {
        return snLowerLevelPk;
    }

    public void setSnLowerLevelPk ( long snLowerLevelPk ) {
        this.snLowerLevelPk = snLowerLevelPk;
    }

    public void setContainer(String container) {
        this.container = container;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
    }

    public String getContainer() {
        return container;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public long getLlUlsn () {
        return llUlsn;
    }

    public void setLlUlsn ( long llUlsn ) {
        this.llUlsn = llUlsn;
    }

    public String getLlSerialNumber () {
        return llSerialNumber;
    }

    public void setLlSerialNumber ( String llSerialNumber ) {
        this.llSerialNumber = llSerialNumber;
    }

    public String getLlPartNumber () {
        return llPartNumber;
    }

    public void setLlPartNumber ( String llPartNumber ) {
        this.llPartNumber = llPartNumber;
    }

    public String getLlCustCode () {
        return llCustCode;
    }

    public void setLlCustCode ( String llCustCode ) {
        this.llCustCode = llCustCode;
    }

    public long getLlsn () {
        return llsn;
    }

    public void setLlsn ( long llsn ) {
        this.llsn = llsn;
    }

    public String getLlPartRevision () {
        return llPartRevision;
    }

    public void setLlPartRevision ( String llPartRevision ) {
        this.llPartRevision = llPartRevision;
    }

    public BigDecimal getUlRev () {
        return ulRev;
    }

    public void setUlRev ( BigDecimal ulRev ) {
        this.ulRev = ulRev;
    }

    public Long getRisn () {
        return risn;
    }

    public void setRisn ( Long risn ) {
        this.risn = risn;
    }

    public Long getLlCustMtsn () {
        return llCustMtsn;
    }

    public void setLlCustMtsn ( Long llCustMtsn ) {
        this.llCustMtsn = llCustMtsn;
    }

    public String getLlRefDesignator () {
        return llRefDesignator;
    }

    public void setLlRefDesignator ( String llRefDesignator ) {
        this.llRefDesignator = llRefDesignator;
    }

    public String getBusinessUnit () {
        return businessUnit;
    }

    public void setBusinessUnit ( String businessUnit ) {
        this.businessUnit = businessUnit;
    }

    public long getLlOrder () {
        return llOrder;
    }

    public void setLlOrder ( long llOrder ) {
        this.llOrder = llOrder;
    }

    public long getAttachmentGrp () {
        return attachmentGrp;
    }

    public void setAttachmentGrp ( long attachmentGrp ) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getLotCode () {
        return lotCode;
    }

    public void setLotCode ( String lotCode ) {
        this.lotCode = lotCode;
    }

    public String getDateCode () {
        return dateCode;
    }

    public void setDateCode ( String dateCode ) {
        this.dateCode = dateCode;
    }

    public String getReceiverNumber () {
        return receiverNumber;
    }

    public void setReceiverNumber ( String receiverNumber ) {
        this.receiverNumber = receiverNumber;
    }

    public String getTraceBySerialNumber () {
        return traceBySerialNumber;
    }

    public void setTraceBySerialNumber ( String traceBySerialNumber ) {
        this.traceBySerialNumber = traceBySerialNumber;
    }

    public String getTraceByLotCode () {
        return traceByLotCode;
    }

    public void setTraceByLotCode ( String traceByLotCode ) {
        this.traceByLotCode = traceByLotCode;
    }

    public String getTraceByDateCode () {
        return traceByDateCode;
    }

    public void setTraceByDateCode ( String traceByDateCode ) {
        this.traceByDateCode = traceByDateCode;
    }

    public String getTraceByReceiverNumber () {
        return traceByReceiverNumber;
    }

    public void setTraceByReceiverNumber ( String traceByReceiverNumber ) {
        this.traceByReceiverNumber = traceByReceiverNumber;
    }

    public String getHeatCode () {
        return heatCode;
    }

    public void setHeatCode ( String heatCode ) {
        this.heatCode = heatCode;
    }

    public String getTraceCode () {
        return traceCode;
    }

    public void setTraceCode ( String traceCode ) {
        this.traceCode = traceCode;
    }

    public String getTraceByHeatCode () {
        return traceByHeatCode;
    }

    public void setTraceByHeatCode ( String traceByHeatCode ) {
        this.traceByHeatCode = traceByHeatCode;
    }

    public String getTraceByTraceCode () {
        return traceByTraceCode;
    }

    public void setTraceByTraceCode ( String traceByTraceCode ) {
        this.traceByTraceCode = traceByTraceCode;
    }

    public String getUidConfirmed () {
        return uidConfirmed;
    }

    public void setUidConfirmed ( String uidConfirmed ) {
        this.uidConfirmed = uidConfirmed;
    }

    public Date getDateConfirmed () {
        return dateConfirmed;
    }

    public void setDateConfirmed ( Date dateConfirmed ) {
        this.dateConfirmed = dateConfirmed;
    }

    public String getWhoConfirmed () {
        return whoConfirmed;
    }

    public void setWhoConfirmed ( String whoConfirmed ) {
        this.whoConfirmed = whoConfirmed;
    }

    public String getStoredUid () {
        return storedUid;
    }

    public void setStoredUid ( String storedUid ) {
        this.storedUid = storedUid;
    }

    public BigDecimal getLlQuantity () {
        return llQuantity;
    }

    public void setLlQuantity ( BigDecimal llQuantity ) {
        this.llQuantity = llQuantity;
    }

    public String getLlQtyType () {
        return llQtyType;
    }

    public void setLlQtyType ( String llQtyType ) {
        this.llQtyType = llQtyType;
    }

    public String getLlComponentFindNumber () {
        return llComponentFindNumber;
    }

    public void setLlComponentFindNumber ( String llComponentFindNumber ) {
        this.llComponentFindNumber = llComponentFindNumber;
    }

    public Long getLlComponentLnNumber () {
        return llComponentLnNumber;
    }

    public void setLlComponentLnNumber ( Long llComponentLnNumber ) {
        this.llComponentLnNumber = llComponentLnNumber;
    }

    public String getLlComponentType () {
        return llComponentType;
    }

    public void setLlComponentType ( String llComponentType ) {
        this.llComponentType = llComponentType;
    }

    public String getLlMakeBuy () {
        return llMakeBuy;
    }

    public void setLlMakeBuy ( String llMakeBuy ) {
        this.llMakeBuy = llMakeBuy;
    }

    public Date getLlEffectStartDate () {
        return llEffectStartDate;
    }

    public void setLlEffectStartDate ( Date llEffectStartDate ) {
        this.llEffectStartDate = llEffectStartDate;
    }

    public Date getLlEffectEndDate () {
        return llEffectEndDate;
    }

    public void setLlEffectEndDate ( Date llEffectEndDate ) {
        this.llEffectEndDate = llEffectEndDate;
    }

    public String getLlComponentRelease () {
        return llComponentRelease;
    }

    public void setLlComponentRelease ( String llComponentRelease ) {
        this.llComponentRelease = llComponentRelease;
    }

    public Date getLlComponentReleaseDate () {
        return llComponentReleaseDate;
    }

    public void setLlComponentReleaseDate ( Date llComponentReleaseDate ) {
        this.llComponentReleaseDate = llComponentReleaseDate;
    }

    public String getLlComponentBomConfigId () {
        return llComponentBomConfigId;
    }

    public void setLlComponentBomConfigId ( String llComponentBomConfigId ) {
        this.llComponentBomConfigId = llComponentBomConfigId;
    }

    public String getTraceByUid () {
        return traceByUid;
    }

    public void setTraceByUid ( String traceByUid ) {
        this.traceByUid = traceByUid;
    }

    public String getRawUid () {
        return rawUid;
    }

    public void setRawUid ( String rawUid ) {
        this.rawUid = rawUid;
    }

    public String getConcatenatedUid () {
        return concatenatedUid;
    }

    public void setConcatenatedUid ( String concatenatedUid ) {
        this.concatenatedUid = concatenatedUid;
    }

    public String getTraceByWorkOrder () {
        return traceByWorkOrder;
    }

    public void setTraceByWorkOrder ( String traceByWorkOrder ) {
        this.traceByWorkOrder = traceByWorkOrder;
    }

    public String getWorkOrder () {
        return workOrder;
    }

    public void setWorkOrder ( String workOrder ) {
        this.workOrder = workOrder;
    }

    public String getLlDesignRevision () {
        return llDesignRevision;
    }

    public void setLlDesignRevision ( String llDesignRevision ) {
        this.llDesignRevision = llDesignRevision;
    }

    public String getAllowRevDifference () {
        return allowRevDifference;
    }

    public void setAllowRevDifference ( String allowRevDifference ) {
        this.allowRevDifference = allowRevDifference;
    }

    public String getTraceByShelfLife () {
        return traceByShelfLife;
    }

    public void setTraceByShelfLife ( String traceByShelfLife ) {
        this.traceByShelfLife = traceByShelfLife;
    }

    public Long getLifeCycleDuration () {
        return lifeCycleDuration;
    }

    public void setLifeCycleDuration ( Long lifeCycleDuration ) {
        this.lifeCycleDuration = lifeCycleDuration;
    }

    public String getTimeControlledItem () {
        return timeControlledItem;
    }

    public void setTimeControlledItem ( String timeControlledItem ) {
        this.timeControlledItem = timeControlledItem;
    }

    public String getSoftwareRequired () {
        return softwareRequired;
    }

    public void setSoftwareRequired ( String softwareRequired ) {
        this.softwareRequired = softwareRequired;
    }

    public String getItemType () {
        return itemType;
    }

    public void setItemType ( String itemType ) {
        this.itemType = itemType;
    }

    public String getSoftwareType () {
        return softwareType;
    }

    public void setSoftwareType ( String softwareType ) {
        this.softwareType = softwareType;
    }

    public String getSoftwareCscName () {
        return softwareCscName;
    }

    public void setSoftwareCscName ( String softwareCscName ) {
        this.softwareCscName = softwareCscName;
    }

    public String getSoftwareVersion () {
        return softwareVersion;
    }

    public void setSoftwareVersion ( String softwareVersion ) {
        this.softwareVersion = softwareVersion;
    }

    public String getRemovedLlSerialNumber () {
        return removedLlSerialNumber;
    }

    public void setRemovedLlSerialNumber ( String removedLlSerialNumber ) {
        this.removedLlSerialNumber = removedLlSerialNumber;
    }

    public String getBuildComment () {
        return buildComment;
    }

    public void setBuildComment ( String buildComment ) {
        this.buildComment = buildComment;
    }

    public String getLineReplaceableUnit () {
        return lineReplaceableUnit;
    }

    public void setLineReplaceableUnit ( String lineReplaceableUnit ) {
        this.lineReplaceableUnit = lineReplaceableUnit;
    }

    public long getComponentId () {
        return componentId;
    }

    public void setComponentId ( long componentId ) {
        this.componentId = componentId;
    }

    public long getComponentRev () {
        return componentRev;
    }

    public void setComponentRev ( long componentRev ) {
        this.componentRev = componentRev;
    }

    public String getWhoModified () {
        return whoModified;
    }

    public void setWhoModified ( String whoModified ) {
        this.whoModified = whoModified;
    }

    public Date getDateModified () {
        return dateModified;
    }

    public void setDateModified ( Date dateModified ) {
        this.dateModified = dateModified;
    }

    public String getQaConfirmed () {
        return qaConfirmed;
    }

    public void setQaConfirmed ( String qaConfirmed ) {
        this.qaConfirmed = qaConfirmed;
    }

    public Date getDateQaConfirmed () {
        return dateQaConfirmed;
    }

    public void setDateQaConfirmed ( Date dateQaConfirmed ) {
        this.dateQaConfirmed = dateQaConfirmed;
    }

    public String getWhoQaConfirmed () {
        return whoQaConfirmed;
    }

    public void setWhoQaConfirmed ( String whoQaConfirmed ) {
        this.whoQaConfirmed = whoQaConfirmed;
    }

    public String getDrawingRev () {
        return drawingRev;
    }

    public void setDrawingRev ( String drawingRev ) {
        this.drawingRev = drawingRev;
    }

    public String getDrawingNumber () {
        return drawingNumber;
    }

    public void setDrawingNumber ( String drawingNumber ) {
        this.drawingNumber = drawingNumber;
    }

    public String getSupplier () {
        return supplier;
    }

    public void setSupplier ( String supplier ) {
        this.supplier = supplier;
    }

    public Long getFaiNumber () {
        return faiNumber;
    }

    public void setFaiNumber ( Long faiNumber ) {
        this.faiNumber = faiNumber;
    }

    public String getCustomerReportable () {
        return customerReportable;
    }

    public void setCustomerReportable ( String customerReportable ) {
        this.customerReportable = customerReportable;
    }

    public String getLlPartPlanner () {
        return llPartPlanner;
    }

    public void setLlPartPlanner ( String llPartPlanner ) {
        this.llPartPlanner = llPartPlanner;
    }

    public String getPhantomNextAssembly () {
        return phantomNextAssembly;
    }

    public void setPhantomNextAssembly ( String phantomNextAssembly ) {
        this.phantomNextAssembly = phantomNextAssembly;
    }

    public String getEcpNumber () {
        return ecpNumber;
    }

    public void setEcpNumber ( String ecpNumber ) {
        this.ecpNumber = ecpNumber;
    }

    public String getPartDesc () {
        return partDesc;
    }

    public void setPartDesc ( String partDesc ) {
        this.partDesc = partDesc;
    }

    public BigDecimal getTotalQuantity () {
        return totalQuantity;
    }

    public void setTotalQuantity ( BigDecimal totalQuantity ) {
        this.totalQuantity = totalQuantity;
    }

    public String getPartCriticality () {
        return partCriticality;
    }

    public void setPartCriticality ( String partCriticality ) {
        this.partCriticality = partCriticality;
    }

    public String getExternallyManaged () {
        return externallyManaged;
    }

    public void setExternallyManaged ( String externallyManaged ) {
        this.externallyManaged = externallyManaged;
    }

    public Long getStepOrder () {
        return stepOrder;
    }

    public void setStepOrder ( Long stepOrder ) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public List<String> getSerialNumList () {
        return serialNumList;
    }

    public void setSerialNumList ( List<String> serialNumList ) {
        this.serialNumList = serialNumList;
    }

    public List<String> getLotCodeList () {
        return lotCodeList;
    }

    public void setLotCodeList ( List<String> lotCodeList ) {
        this.lotCodeList = lotCodeList;
    }

    public List<String> getDateCodeList () {
        return dateCodeList;
    }

    public void setDateCodeList ( List<String> dateCodeList ) {
        this.dateCodeList = dateCodeList;
    }

    public List<String> getHeatCodeList () {
        return heatCodeList;
    }

    public void setHeatCodeList ( List<String> heatCodeList ) {
        this.heatCodeList = heatCodeList;
    }

    public boolean isIsDeleted () {
        return isDeleted;
    }

    public void setIsDeleted ( boolean isDeleted ) {
        this.isDeleted = isDeleted;
    }

    public boolean isIsModified () {
        return isModified;
    }

    public void setIsModified ( boolean isModified ) {
        this.isModified = isModified;
    }

    public boolean isIsInserted () {
        return isInserted;
    }

    public void setIsInserted ( boolean isInserted ) {
        this.isInserted = isInserted;
    }

    public Date getShelfLifeExpiration() {
        return shelfLifeExpiration;
    }

    public void setShelfLifeExpiration(Date shelfLifeExpiration) {
        this.shelfLifeExpiration = shelfLifeExpiration;
    }

    public Date getShelfLifeWipExpiration() {
        return shelfLifeWipExpiration;
    }

    public void setShelfLifeWipExpiration(Date shelfLifeWipExpiration) {
        this.shelfLifeWipExpiration = shelfLifeWipExpiration;
    }

    public BigDecimal getTotalIssuedQuantity() {
        return totalIssuedQuantity;
    }

    public void setTotalIssuedQuantity(BigDecimal totalIssuedQuantity) {
        this.totalIssuedQuantity = totalIssuedQuantity;
    }

    public String getTcmOverConsumptionValid() {
        return tcmOverConsumptionValid;
    }

    public String getTemperatureControlledItem() {
        return temperatureControlledItem;
    }

    public void setTcmOverConsumptionValid(String tcmOverConsumptionValid) {
        this.tcmOverConsumptionValid = tcmOverConsumptionValid;
    }

    public void setTemperatureControlledItem(String temperatureControlledItem) {
        this.temperatureControlledItem = temperatureControlledItem;
    }

    public BigDecimal getIssuedQuantity() {
        return issuedQuantity;
    }

    public void setIssuedQuantity(BigDecimal issuedQuantity) {
        this.issuedQuantity = issuedQuantity;
    }

    public String getSuppressMatAllocToHost() {
        return suppressMatAllocToHost;
    }

    public void setSuppressMatAllocToHost(String suppressMatAllocToHost) {
        this.suppressMatAllocToHost = suppressMatAllocToHost;
    }

    public Long getCureStepOrder() {
        return cureStepOrder;
    }

    public void setCureStepOrder(Long cureStepOrder) {
        this.cureStepOrder = cureStepOrder;
    }

    public Long getCureSubStepOrder() {
        return cureSubStepOrder;
    }

    public void setCureSubStepOrder(Long cureSubStepOrder) {
        this.cureSubStepOrder = cureSubStepOrder;
    }

    public String getLlSupplyType() {
        return llSupplyType;
    }

    public void setLlSupplyType(String llSupplyType) {
        this.llSupplyType = llSupplyType;
    }

    public boolean isAlterOperation() {
        return alterOperation;
    }

    public void setAlterOperation(boolean alterOperation) {
        this.alterOperation = alterOperation;
    }

    public String getTreatInventoryAsSingleItem() {
        return treatInventoryAsSingleItem;
    }

    public void setTreatInventoryAsSingleItem(String treatInventoryAsSingleItem) {
        this.treatInventoryAsSingleItem = treatInventoryAsSingleItem;
    }

    public Map<Long, TraceableCustomData> getCustomElementDataMap() {
        return customElementDataMap;
    }

    public void setCustomElementDataMap(Map<Long, TraceableCustomData> customElementDataMap) {
        this.customElementDataMap = customElementDataMap;
    }
}

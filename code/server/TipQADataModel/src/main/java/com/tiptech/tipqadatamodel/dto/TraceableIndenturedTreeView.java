// LINT_TAG 2130C54D4366F7340D5878BAC38E502B0A9D3AC36977A43BBED1F07794A84E4B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author rs
 */
public class TraceableIndenturedTreeView implements Comparable<TraceableIndenturedTreeView> {
    
    //keys for indentured tree view
    private Long keyId;
    private Long parentId;
    private Boolean hasNc;
    private long depth;
    private long orderOfPrint;

    //snUpperLevel
    private long ulsn;
    private String ulSerialNumber;
    private String ulPartNumber;
    private String ulOperation;
    private String RStatus;
    private String ulPartRev;
    private Long ulConfigMtsn;
    private String deviceApproved;
    private String isConfigComplete;
    private String ulLotCode;
    private String ulDateCode;
    private String ulHeatCode;
    private String ulTraceCode;
    private BigDecimal ulQuantity;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date configEffDate;
    private BigDecimal ulBomRev;
    private String systemVersion;
    private String systemRevision;
    private String ulReceiverNumber;
    private String ulPartPlanner;
    private String inventoryItemNumber;
    
    //upper and lower
    private BigDecimal ulRev;
    private String businessUnit;
    private long attachmentGrp;
    private String uidConfirmed;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateConfirmed;
    private String whoConfirmed;
    private String storedUid;
    private String rawUid;
    private String concatenatedUid;
    private String workOrder;
    private String lineReplaceableUnit;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String drawingRev;
    private String drawingNumber;
    private String customerReportable;
    
    //added
    private String partNumber;
    private String serialNumber;
    private String partDesc;
    private String partPlanner;
    private String partCriticality;
    private String externallyManaged;
    
    // from SnLowerLevel
    private long snLowerLevelPk;
    private long llUlsn;
    private String llSerialNumber;
    private String llPartNumber;
    private String llCustCode;
    private long llsn;
    private String llPartRevision;
    private Long risn;
    private Long llCustMtsn;
    private String llRefDesignator;
    private long llOrder;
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
    private BigDecimal llQuantity;
    private String llQtyType;
    private String llComponentFindNumber;
    private Long llComponentLnNumber;
    private String llComponentType;
    private String llMakeBuy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date llEffectStartDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date llEffectEndDate;
    private String llComponentRelease;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date llComponentReleaseDate;
    private String llComponentBomConfigId;
    private String traceByUid;
    private String traceByWorkOrder;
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
    private long componentId;
    private long componentRev;
    private String qaConfirmed;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateQaConfirmed;
    private String whoQaConfirmed;
    private String supplier;
    private Long faiNumber;
    private String llPartPlanner;
    private String phantomNextAssembly;
    private String ecpNumber;
    private String llWorkOrder;

    // From SN_LOWER_LEVEL_EXT
    private String container;
    private String llInventoryItemNumber;
    private String traceByInventoryItemNumber;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date shelfLifeExpiration;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date shelfLifeWipExpiration;
    private Long cureStepOrder;
    private Long cureSubStepOrder;
    
    //NC
    private long ncsn;
    private String ncnumber;
    private String ncStatus;
    private String resp;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date ncDateCls;
    private String ncDrawNum;
    private String ncDrawRev;

    //G_SERIAL_ASSIGN FOR CUSTOMER SERIAL num
    private  String custSerialNumber;

    // For Fleet Management
    private long snLogEventSummaryPk;
    private BigDecimal currentIntervalHours;
    private BigDecimal totalIntervalHours;
    private BigDecimal currentIntervalUse;
    private BigDecimal totalIntervalUse;
    private String intervalControlledItem;
    private BigDecimal hoursInterval;
    private BigDecimal hoursWarnAt;
    private String hoursLifeLimited;
    private BigDecimal hoursLifeLimit;
    private BigDecimal hoursLifeLimitWarnAt;
    private BigDecimal useInterval;
    private BigDecimal useWarnAt;
    private String useLifeLimited;
    private BigDecimal useLifeLimit;
    private BigDecimal useLifeLimitWarnAt;
    private List<SnCustomData> customDataSegments;
    private List<GUiElementsDTO> gUiElementsList;
    private List<ItemMasterRelSegmentDTO> relSegmentList;

    public String getCustSerialNumber() {
        return custSerialNumber;
    }

    public void setCustSerialNumber(String custSerialNumber) {
        this.custSerialNumber = custSerialNumber;
    }

    public String getResp() {
        return resp;
    }

    public void setResp(String resp) {
        this.resp = resp;
    }

    public long getDepth() {
        return depth;
    }

    public void setDepth(long depth) {
        this.depth = depth;
    }

    public long getOrderOfPrint() {
        return orderOfPrint;
    }

    public void setOrderOfPrint(long orderOfPrint) {
        this.orderOfPrint = orderOfPrint;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }
  

    public Long getKeyId() {
        return keyId;
    }

    public void setKeyId(Long keyId) {
        this.keyId = keyId;
    }

    public Long getParentId() {
        return parentId;
    }

    public void setParentId(Long parentId) {
        this.parentId = parentId;
    }

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }

    public String getUlSerialNumber() {
        return ulSerialNumber;
    }

    public void setUlSerialNumber(String ulSerialNumber) {
        this.ulSerialNumber = ulSerialNumber;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public String getUlOperation() {
        return ulOperation;
    }

    public void setUlOperation(String ulOperation) {
        this.ulOperation = ulOperation;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getUlPartRev() {
        return ulPartRev;
    }

    public void setUlPartRev(String ulPartRev) {
        this.ulPartRev = ulPartRev;
    }

    public Long getUlConfigMtsn() {
        return ulConfigMtsn;
    }

    public void setUlConfigMtsn(Long ulConfigMtsn) {
        this.ulConfigMtsn = ulConfigMtsn;
    }

    public String getDeviceApproved() {
        return deviceApproved;
    }

    public void setDeviceApproved(String deviceApproved) {
        this.deviceApproved = deviceApproved;
    }

    public String getIsConfigComplete() {
        return isConfigComplete;
    }

    public void setIsConfigComplete(String isConfigComplete) {
        this.isConfigComplete = isConfigComplete;
    }

    public String getUlLotCode() {
        return ulLotCode;
    }

    public void setUlLotCode(String ulLotCode) {
        this.ulLotCode = ulLotCode;
    }

    public String getUlDateCode() {
        return ulDateCode;
    }

    public void setUlDateCode(String ulDateCode) {
        this.ulDateCode = ulDateCode;
    }

    public String getUlHeatCode() {
        return ulHeatCode;
    }

    public void setUlHeatCode(String ulHeatCode) {
        this.ulHeatCode = ulHeatCode;
    }

    public String getUlTraceCode() {
        return ulTraceCode;
    }

    public void setUlTraceCode(String ulTraceCode) {
        this.ulTraceCode = ulTraceCode;
    }

    public BigDecimal getUlQuantity() {
        return ulQuantity;
    }

    public void setUlQuantity(BigDecimal ulQuantity) {
        this.ulQuantity = ulQuantity;
    }

    public Date getConfigEffDate() {
        return configEffDate;
    }

    public void setConfigEffDate(Date configEffDate) {
        this.configEffDate = configEffDate;
    }

    public BigDecimal getUlBomRev() {
        return ulBomRev;
    }

    public void setUlBomRev(BigDecimal ulBomRev) {
        this.ulBomRev = ulBomRev;
    }

    public String getSystemVersion() {
        return systemVersion;
    }

    public void setSystemVersion(String systemVersion) {
        this.systemVersion = systemVersion;
    }

    public String getSystemRevision() {
        return systemRevision;
    }

    public void setSystemRevision(String systemRevision) {
        this.systemRevision = systemRevision;
    }

    public String getUlReceiverNumber() {
        return ulReceiverNumber;
    }

    public void setUlReceiverNumber(String ulReceiverNumber) {
        this.ulReceiverNumber = ulReceiverNumber;
    }

    public String getUlPartPlanner() {
        return ulPartPlanner;
    }

    public void setUlPartPlanner(String ulPartPlanner) {
        this.ulPartPlanner = ulPartPlanner;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getUidConfirmed() {
        return uidConfirmed;
    }

    public void setUidConfirmed(String uidConfirmed) {
        this.uidConfirmed = uidConfirmed;
    }

    public Date getDateConfirmed() {
        return dateConfirmed;
    }

    public void setDateConfirmed(Date dateConfirmed) {
        this.dateConfirmed = dateConfirmed;
    }

    public String getWhoConfirmed() {
        return whoConfirmed;
    }

    public void setWhoConfirmed(String whoConfirmed) {
        this.whoConfirmed = whoConfirmed;
    }

    public String getStoredUid() {
        return storedUid;
    }

    public void setStoredUid(String storedUid) {
        this.storedUid = storedUid;
    }

    public String getRawUid() {
        return rawUid;
    }

    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }

    public String getConcatenatedUid() {
        return concatenatedUid;
    }

    public void setConcatenatedUid(String concatenatedUid) {
        this.concatenatedUid = concatenatedUid;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getLineReplaceableUnit() {
        return lineReplaceableUnit;
    }

    public void setLineReplaceableUnit(String lineReplaceableUnit) {
        this.lineReplaceableUnit = lineReplaceableUnit;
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

    public String getDrawingRev() {
        return drawingRev;
    }

    public void setDrawingRev(String drawingRev) {
        this.drawingRev = drawingRev;
    }

    public String getDrawingNumber() {
        return drawingNumber;
    }

    public void setDrawingNumber(String drawingNumber) {
        this.drawingNumber = drawingNumber;
    }

    public String getCustomerReportable() {
        return customerReportable;
    }

    public void setCustomerReportable(String customerReportable) {
        this.customerReportable = customerReportable;
    }

    public long getSnLowerLevelPk() {
        return snLowerLevelPk;
    }

    public void setSnLowerLevelPk(long snLowerLevelPk) {
        this.snLowerLevelPk = snLowerLevelPk;
    }

    public long getLlUlsn() {
        return llUlsn;
    }

    public void setLlUlsn(long llUlsn) {
        this.llUlsn = llUlsn;
    }

    public String getLlSerialNumber() {
        return llSerialNumber;
    }

    public void setLlSerialNumber(String llSerialNumber) {
        this.llSerialNumber = llSerialNumber;
    }

    public String getLlPartNumber() {
        return llPartNumber;
    }

    public void setLlPartNumber(String llPartNumber) {
        this.llPartNumber = llPartNumber;
    }

    public String getLlCustCode() {
        return llCustCode;
    }

    public void setLlCustCode(String llCustCode) {
        this.llCustCode = llCustCode;
    }

    public long getLlsn() {
        return llsn;
    }

    public void setLlsn(long llsn) {
        this.llsn = llsn;
    }

    public String getLlPartRevision() {
        return llPartRevision;
    }

    public void setLlPartRevision(String llPartRevision) {
        this.llPartRevision = llPartRevision;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public Long getLlCustMtsn() {
        return llCustMtsn;
    }

    public void setLlCustMtsn(Long llCustMtsn) {
        this.llCustMtsn = llCustMtsn;
    }

    public String getLlRefDesignator() {
        return llRefDesignator;
    }

    public void setLlRefDesignator(String llRefDesignator) {
        this.llRefDesignator = llRefDesignator;
    }

    public long getLlOrder() {
        return llOrder;
    }

    public void setLlOrder(long llOrder) {
        this.llOrder = llOrder;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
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

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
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

    public BigDecimal getLlQuantity() {
        return llQuantity;
    }

    public void setLlQuantity(BigDecimal llQuantity) {
        this.llQuantity = llQuantity;
    }

    public String getLlQtyType() {
        return llQtyType;
    }

    public void setLlQtyType(String llQtyType) {
        this.llQtyType = llQtyType;
    }

    public String getLlComponentFindNumber() {
        return llComponentFindNumber;
    }

    public void setLlComponentFindNumber(String llComponentFindNumber) {
        this.llComponentFindNumber = llComponentFindNumber;
    }

    public Long getLlComponentLnNumber() {
        return llComponentLnNumber;
    }

    public void setLlComponentLnNumber(Long llComponentLnNumber) {
        this.llComponentLnNumber = llComponentLnNumber;
    }

    public String getLlComponentType() {
        return llComponentType;
    }

    public void setLlComponentType(String llComponentType) {
        this.llComponentType = llComponentType;
    }

    public String getLlMakeBuy() {
        return llMakeBuy;
    }

    public void setLlMakeBuy(String llMakeBuy) {
        this.llMakeBuy = llMakeBuy;
    }

    public Date getLlEffectStartDate() {
        return llEffectStartDate;
    }

    public void setLlEffectStartDate(Date llEffectStartDate) {
        this.llEffectStartDate = llEffectStartDate;
    }

    public Date getLlEffectEndDate() {
        return llEffectEndDate;
    }

    public void setLlEffectEndDate(Date llEffectEndDate) {
        this.llEffectEndDate = llEffectEndDate;
    }

    public String getLlComponentRelease() {
        return llComponentRelease;
    }

    public void setLlComponentRelease(String llComponentRelease) {
        this.llComponentRelease = llComponentRelease;
    }

    public Date getLlComponentReleaseDate() {
        return llComponentReleaseDate;
    }

    public void setLlComponentReleaseDate(Date llComponentReleaseDate) {
        this.llComponentReleaseDate = llComponentReleaseDate;
    }

    public String getLlComponentBomConfigId() {
        return llComponentBomConfigId;
    }

    public void setLlComponentBomConfigId(String llComponentBomConfigId) {
        this.llComponentBomConfigId = llComponentBomConfigId;
    }

    public String getTraceByUid() {
        return traceByUid;
    }

    public void setTraceByUid(String traceByUid) {
        this.traceByUid = traceByUid;
    }

    public String getTraceByWorkOrder() {
        return traceByWorkOrder;
    }

    public void setTraceByWorkOrder(String traceByWorkOrder) {
        this.traceByWorkOrder = traceByWorkOrder;
    }

    public String getLlDesignRevision() {
        return llDesignRevision;
    }

    public void setLlDesignRevision(String llDesignRevision) {
        this.llDesignRevision = llDesignRevision;
    }

    public String getAllowRevDifference() {
        return allowRevDifference;
    }

    public void setAllowRevDifference(String allowRevDifference) {
        this.allowRevDifference = allowRevDifference;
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

    public String getSoftwareCscName() {
        return softwareCscName;
    }

    public void setSoftwareCscName(String softwareCscName) {
        this.softwareCscName = softwareCscName;
    }

    public String getSoftwareVersion() {
        return softwareVersion;
    }

    public void setSoftwareVersion(String softwareVersion) {
        this.softwareVersion = softwareVersion;
    }

    public String getRemovedLlSerialNumber() {
        return removedLlSerialNumber;
    }

    public void setRemovedLlSerialNumber(String removedLlSerialNumber) {
        this.removedLlSerialNumber = removedLlSerialNumber;
    }

    public String getBuildComment() {
        return buildComment;
    }

    public void setBuildComment(String buildComment) {
        this.buildComment = buildComment;
    }

    public long getComponentId() {
        return componentId;
    }

    public void setComponentId(long componentId) {
        this.componentId = componentId;
    }

    public long getComponentRev() {
        return componentRev;
    }

    public void setComponentRev(long componentRev) {
        this.componentRev = componentRev;
    }

    public String getQaConfirmed() {
        return qaConfirmed;
    }

    public void setQaConfirmed(String qaConfirmed) {
        this.qaConfirmed = qaConfirmed;
    }

    public Date getDateQaConfirmed() {
        return dateQaConfirmed;
    }

    public void setDateQaConfirmed(Date dateQaConfirmed) {
        this.dateQaConfirmed = dateQaConfirmed;
    }

    public String getWhoQaConfirmed() {
        return whoQaConfirmed;
    }

    public void setWhoQaConfirmed(String whoQaConfirmed) {
        this.whoQaConfirmed = whoQaConfirmed;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public Long getFaiNumber() {
        return faiNumber;
    }

    public void setFaiNumber(Long faiNumber) {
        this.faiNumber = faiNumber;
    }

    public String getLlPartPlanner() {
        return llPartPlanner;
    }

    public void setLlPartPlanner(String llPartPlanner) {
        this.llPartPlanner = llPartPlanner;
    }

    public String getPhantomNextAssembly() {
        return phantomNextAssembly;
    }

    public void setPhantomNextAssembly(String phantomNextAssembly) {
        this.phantomNextAssembly = phantomNextAssembly;
    }

    public String getEcpNumber() {
        return ecpNumber;
    }

    public void setEcpNumber(String ecpNumber) {
        this.ecpNumber = ecpNumber;
    }

    public Boolean getHasNc() {
        return hasNc;
    }

    public void setHasNc(Boolean hasNc) {
        this.hasNc = hasNc;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getPartCriticality() {
        return partCriticality;
    }

    public void setPartCriticality(String partCriticality) {
        this.partCriticality = partCriticality;
    }

    public String getExternallyManaged() {
        return externallyManaged;
    }

    public void setExternallyManaged(String externallyManaged) {
        this.externallyManaged = externallyManaged;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getLlInventoryItemNumber() {
        return llInventoryItemNumber;
    }

    public void setLlInventoryItemNumber(String llInventoryItemNumber) {
        this.llInventoryItemNumber = llInventoryItemNumber;
    }

    public String getContainer() {
        return container;
    }

    public void setContainer(String container) {
        this.container = container;
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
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

    public void setIndenturedData(){
        
        if(!StringHelper.isNullorEmpty(this.ulPartNumber)){
            this.partNumber = this.ulPartNumber;
        }else if (!StringHelper.isNullorEmpty(this.llPartNumber)){
            this.partNumber = this.llPartNumber;
        }
        
        if(!StringHelper.isNullorEmpty(this.ulSerialNumber)){
            this.serialNumber = this.ulSerialNumber;
        }else if (!StringHelper.isNullorEmpty(this.llSerialNumber)){
            this.serialNumber = this.llSerialNumber;
        }
        
        if(!StringHelper.isNullorEmpty(this.ulPartPlanner)){
            this.partPlanner = this.ulPartPlanner;
        }else if (!StringHelper.isNullorEmpty(this.llPartPlanner)){
            this.partPlanner = this.llPartPlanner;
        }

    }

    public int compareTo(TraceableIndenturedTreeView compareTree) {
        if(compareTree.getOrderOfPrint() > this.getOrderOfPrint()){
            return -1;
        }
        return 1;
    }

    @Override
    public String toString() {
        return "TraceableIndenturedTreeView{" + "keyId=" + keyId + ", parentId=" + parentId + ", hasNc=" + hasNc + ", ulsn=" + ulsn + ", ulSerialNumber=" + ulSerialNumber + ", ulPartNumber=" + ulPartNumber + ", ulOperation=" + ulOperation + ", RStatus=" + RStatus + ", ulPartRev=" + ulPartRev + ", ulConfigMtsn=" + ulConfigMtsn + ", deviceApproved=" + deviceApproved + ", isConfigComplete=" + isConfigComplete + ", ulLotCode=" + ulLotCode + ", ulDateCode=" + ulDateCode + ", ulHeatCode=" + ulHeatCode + ", ulTraceCode=" + ulTraceCode + ", ulQuantity=" + ulQuantity + ", configEffDate=" + configEffDate + ", ulBomRev=" + ulBomRev + ", systemVersion=" + systemVersion + ", systemRevision=" + systemRevision + ", ulReceiverNumber=" + ulReceiverNumber + ", ulPartPlanner=" + ulPartPlanner + ", ulRev=" + ulRev + ", businessUnit=" + businessUnit + ", attachmentGrp=" + attachmentGrp + ", uidConfirmed=" + uidConfirmed + ", dateConfirmed=" + dateConfirmed + ", whoConfirmed=" + whoConfirmed + ", storedUid=" + storedUid + ", rawUid=" + rawUid + ", concatenatedUid=" + concatenatedUid + ", workOrder=" + workOrder + ", lineReplaceableUnit=" + lineReplaceableUnit + ", whoModified=" + whoModified + ", dateModified=" + dateModified + ", drawingRev=" + drawingRev + ", drawingNumber=" + drawingNumber + ", customerReportable=" + customerReportable + ", partNumber=" + partNumber + ", serialNumber=" + serialNumber + ", partDesc=" + partDesc + ", partPlanner=" + partPlanner + ", partCriticality=" + partCriticality + ", externallyManaged=" + externallyManaged + ", snLowerLevelPk=" + snLowerLevelPk + ", llUlsn=" + llUlsn + ", llSerialNumber=" + llSerialNumber + ", llPartNumber=" + llPartNumber + ", llCustCode=" + llCustCode + ", llsn=" + llsn + ", llPartRevision=" + llPartRevision + ", risn=" + risn + ", llCustMtsn=" + llCustMtsn + ", llRefDesignator=" + llRefDesignator + ", llOrder=" + llOrder + ", lotCode=" + lotCode + ", dateCode=" + dateCode + ", receiverNumber=" + receiverNumber + ", traceBySerialNumber=" + traceBySerialNumber + ", traceByLotCode=" + traceByLotCode + ", traceByDateCode=" + traceByDateCode + ", traceByReceiverNumber=" + traceByReceiverNumber + ", heatCode=" + heatCode + ", traceCode=" + traceCode + ", traceByHeatCode=" + traceByHeatCode + ", traceByTraceCode=" + traceByTraceCode + ", llQuantity=" + llQuantity + ", llQtyType=" + llQtyType + ", llComponentFindNumber=" + llComponentFindNumber + ", llComponentLnNumber=" + llComponentLnNumber + ", llComponentType=" + llComponentType + ", llMakeBuy=" + llMakeBuy + ", llEffectStartDate=" + llEffectStartDate + ", llEffectEndDate=" + llEffectEndDate + ", llComponentRelease=" + llComponentRelease + ", llComponentReleaseDate=" + llComponentReleaseDate + ", llComponentBomConfigId=" + llComponentBomConfigId + ", traceByUid=" + traceByUid + ", traceByWorkOrder=" + traceByWorkOrder + ", llDesignRevision=" + llDesignRevision + ", allowRevDifference=" + allowRevDifference + ", traceByShelfLife=" + traceByShelfLife + ", lifeCycleDuration=" + lifeCycleDuration + ", timeControlledItem=" + timeControlledItem + ", softwareRequired=" + softwareRequired + ", itemType=" + itemType + ", softwareType=" + softwareType + ", softwareCscName=" + softwareCscName + ", softwareVersion=" + softwareVersion + ", removedLlSerialNumber=" + removedLlSerialNumber + ", buildComment=" + buildComment + ", componentId=" + componentId + ", componentRev=" + componentRev + ", qaConfirmed=" + qaConfirmed + ", dateQaConfirmed=" + dateQaConfirmed + ", whoQaConfirmed=" + whoQaConfirmed + ", supplier=" + supplier + ", faiNumber=" + faiNumber + ", llPartPlanner=" + llPartPlanner + ", phantomNextAssembly=" + phantomNextAssembly + ", ecpNumber=" + ecpNumber + ", ncsn=" + ncsn + ", ncnumber=" + ncnumber + ", ncStatus=" + ncStatus + '}';
    }

    public String getLlWorkOrder() {
        return llWorkOrder;
    }

    public void setLlWorkOrder(String llWorkOrder) {
        this.llWorkOrder = llWorkOrder;
    }

    public long getSnLogEventSummaryPk() {
        return snLogEventSummaryPk;
    }

    public void setSnLogEventSummaryPk(long snLogEventSummaryPk) {
        this.snLogEventSummaryPk = snLogEventSummaryPk;
    }

    public BigDecimal getCurrentIntervalHours() {
        return currentIntervalHours;
    }

    public void setCurrentIntervalHours(BigDecimal currentIntervalHours) {
        this.currentIntervalHours = currentIntervalHours;
    }

    public BigDecimal getTotalIntervalHours() {
        return totalIntervalHours;
    }

    public void setTotalIntervalHours(BigDecimal totalIntervalHours) {
        this.totalIntervalHours = totalIntervalHours;
    }

    public BigDecimal getCurrentIntervalUse() {
        return currentIntervalUse;
    }

    public void setCurrentIntervalUse(BigDecimal currentIntervalUse) {
        this.currentIntervalUse = currentIntervalUse;
    }

    public BigDecimal getTotalIntervalUse() {
        return totalIntervalUse;
    }

    public void setTotalIntervalUse(BigDecimal totalIntervalUse) {
        this.totalIntervalUse = totalIntervalUse;
    }

    public String getIntervalControlledItem() {
        return intervalControlledItem;
    }

    public void setIntervalControlledItem(String intervalControlledItem) {
        this.intervalControlledItem = intervalControlledItem;
    }

    public BigDecimal getHoursInterval() {
        return hoursInterval;
    }

    public void setHoursInterval(BigDecimal hoursInterval) {
        this.hoursInterval = hoursInterval;
    }

    public BigDecimal getHoursWarnAt() {
        return hoursWarnAt;
    }

    public void setHoursWarnAt(BigDecimal hoursWarnAt) {
        this.hoursWarnAt = hoursWarnAt;
    }

    public String getHoursLifeLimited() {
        return hoursLifeLimited;
    }

    public void setHoursLifeLimited(String hoursLifeLimited) {
        this.hoursLifeLimited = hoursLifeLimited;
    }

    public BigDecimal getHoursLifeLimit() {
        return hoursLifeLimit;
    }

    public void setHoursLifeLimit(BigDecimal hoursLifeLimit) {
        this.hoursLifeLimit = hoursLifeLimit;
    }

    public BigDecimal getHoursLifeLimitWarnAt() {
        return hoursLifeLimitWarnAt;
    }

    public void setHoursLifeLimitWarnAt(BigDecimal hoursLifeLimitWarnAt) {
        this.hoursLifeLimitWarnAt = hoursLifeLimitWarnAt;
    }

    public BigDecimal getUseInterval() {
        return useInterval;
    }

    public void setUseInterval(BigDecimal useInterval) {
        this.useInterval = useInterval;
    }

    public BigDecimal getUseWarnAt() {
        return useWarnAt;
    }

    public void setUseWarnAt(BigDecimal useWarnAt) {
        this.useWarnAt = useWarnAt;
    }

    public String getUseLifeLimited() {
        return useLifeLimited;
    }

    public void setUseLifeLimited(String useLifeLimited) {
        this.useLifeLimited = useLifeLimited;
    }

    public BigDecimal getUseLifeLimit() {
        return useLifeLimit;
    }

    public void setUseLifeLimit(BigDecimal useLifeLimit) {
        this.useLifeLimit = useLifeLimit;
    }

    public BigDecimal getUseLifeLimitWarnAt() {
        return useLifeLimitWarnAt;
    }

    public void setUseLifeLimitWarnAt(BigDecimal useLifeLimitWarnAt) {
        this.useLifeLimitWarnAt = useLifeLimitWarnAt;
    }

    public List<SnCustomData> getCustomDataSegments() {
        return customDataSegments;
    }

    public void setCustomDataSegments(List<SnCustomData> customDataSegments) {
        this.customDataSegments = customDataSegments;
    }

    public List<GUiElementsDTO> getgUiElementsList() {
        return gUiElementsList;
    }

    public void setgUiElementsList(List<GUiElementsDTO> gUiElementsList) {
        this.gUiElementsList = gUiElementsList;
    }

    public List<ItemMasterRelSegmentDTO> getRelSegmentList() {
        return relSegmentList;
    }

    public void setRelSegmentList(List<ItemMasterRelSegmentDTO> relSegmentList) {
        this.relSegmentList = relSegmentList;
    }

    public Date getNcDateCls() {
        return ncDateCls;
    }

    public void setNcDateCls(Date ncDateCls) {
        this.ncDateCls = ncDateCls;
    }

    public String getNcDrawNum() {
        return ncDrawNum;
    }

    public void setNcDrawNum(String ncDrawNum) {
        this.ncDrawNum = ncDrawNum;
    }

    public String getNcDrawRev() {
        return ncDrawRev;
    }

    public void setNcDrawRev(String ncDrawRev) {
        this.ncDrawRev = ncDrawRev;
    }
}

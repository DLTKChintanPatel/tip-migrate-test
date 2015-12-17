package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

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
    private Date dateConfirmed;
    private String whoConfirmed;
    private String storedUid;
    private BigDecimal llQuantity;
    private String llQtyType;
    private String llComponentFindNumber;
    private Long llComponentLnNumber;
    private String llComponentType;
    private String llMakeBuy;
    private Date llEffectStartDate;
    private Date llEffectEndDate;
    private String llComponentRelease;
    private Date llComponentReleaseDate;
    private String llComponentBomConfigId;
    private String traceByUid;
    private String rawUid;
    private String concatenatedUid;
    private String traceByWorkOrder;
    private String workOrder;
    private String llDesignRevision;
    private String allowRevDifference;
    private String shelfLifeTimeSensitive;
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

    // from GItemMaster
    private String partDesc;

    public LowerLevelResponseDTO(Object[] queryResult) {
        this.snLowerLevelPk = (long) queryResult[0];
        this.llUlsn = (long) queryResult[1];
        this.llSerialNumber = (String) queryResult[2];
        this.llPartNumber = (String) queryResult[3];
        this.llCustCode = (String) queryResult[4];
        this.llsn = (long) queryResult[5];
        this.llPartRevision = (String) queryResult[6];
        this.ulRev = (BigDecimal) queryResult[7];
        this.risn = (Long) queryResult[8];
        this.llCustMtsn = (Long) queryResult[9];
        this.llRefDesignator = (String) queryResult[10];
        this.businessUnit = (String) queryResult[11];
        this.llOrder = (long) queryResult[12];
        this.attachmentGrp = (long) queryResult[13];
        this.lotCode = (String) queryResult[14];
        this.dateCode = (String) queryResult[15];
        this.receiverNumber = (String) queryResult[16];
        this.traceBySerialNumber = (String) queryResult[17];
        this.traceByLotCode = (String) queryResult[18];
        this.traceByDateCode = (String) queryResult[19];
        this.traceByReceiverNumber = (String) queryResult[20];
        this.heatCode = (String) queryResult[21];
        this.traceCode = (String) queryResult[22];
        this.traceByHeatCode = (String) queryResult[23];
        this.traceByTraceCode = (String) queryResult[24];
        this.uidConfirmed = (String) queryResult[25];
        this.dateConfirmed = (Date) queryResult[26];
        this.whoConfirmed = (String) queryResult[27];
        this.storedUid = (String) queryResult[28];
        this.llQuantity = (BigDecimal) queryResult[29];
        this.llQtyType = (String) queryResult[30];
        this.llComponentFindNumber = (String) queryResult[31];
        this.llComponentLnNumber = (Long) queryResult[32];
        this.llComponentType = (String) queryResult[33];
        this.llMakeBuy = (String) queryResult[34];
        this.llEffectStartDate = (Date) queryResult[35];
        this.llEffectEndDate = (Date) queryResult[36];
        this.llComponentRelease = (String) queryResult[37];
        this.llComponentReleaseDate = (Date) queryResult[38];
        this.llComponentBomConfigId = (String) queryResult[39];
        this.traceByUid = (String) queryResult[40];
        this.rawUid = (String) queryResult[41];
        this.concatenatedUid = (String) queryResult[42];
        this.traceByWorkOrder = (String) queryResult[43];
        this.workOrder = (String) queryResult[44];
        this.llDesignRevision = (String) queryResult[45];
        this.allowRevDifference = (String) queryResult[46];
        this.shelfLifeTimeSensitive = (String) queryResult[47];
        this.lifeCycleDuration = (Long) queryResult[48];
        this.timeControlledItem = (String) queryResult[49];
        this.softwareRequired = (String) queryResult[50];
        this.itemType = (String) queryResult[51];
        this.softwareType = (String) queryResult[52];
        this.softwareCscName = (String) queryResult[53];
        this.softwareVersion = (String) queryResult[54];
        this.removedLlSerialNumber = (String) queryResult[55];
        this.buildComment = (String) queryResult[56];
        this.lineReplaceableUnit = (String) queryResult[57];
        this.componentId = (long) queryResult[58];
        this.componentRev = (long) queryResult[59];
        this.whoModified = (String) queryResult[60];
        this.dateModified = (Date) queryResult[61];
        this.qaConfirmed = (String) queryResult[62];
        this.dateQaConfirmed = (Date) queryResult[63];
        this.whoQaConfirmed = (String) queryResult[64];
        this.drawingRev = (String) queryResult[65];
        this.drawingNumber = (String) queryResult[66];
        this.supplier = (String) queryResult[67];
        this.faiNumber = (Long) queryResult[68];
        this.customerReportable = (String) queryResult[69];
        this.llPartPlanner = (String) queryResult[70];
        this.phantomNextAssembly = (String) queryResult[71];
        this.ecpNumber = (String) queryResult[72];

        this.partDesc = (String) queryResult[37];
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

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getLlOrder() {
        return llOrder;
    }

    public void setLlOrder(long llOrder) {
        this.llOrder = llOrder;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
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

    public String getTraceByWorkOrder() {
        return traceByWorkOrder;
    }

    public void setTraceByWorkOrder(String traceByWorkOrder) {
        this.traceByWorkOrder = traceByWorkOrder;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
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

    public String getShelfLifeTimeSensitive() {
        return shelfLifeTimeSensitive;
    }

    public void setShelfLifeTimeSensitive(String shelfLifeTimeSensitive) {
        this.shelfLifeTimeSensitive = shelfLifeTimeSensitive;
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

    public String getLineReplaceableUnit() {
        return lineReplaceableUnit;
    }

    public void setLineReplaceableUnit(String lineReplaceableUnit) {
        this.lineReplaceableUnit = lineReplaceableUnit;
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

    public String getCustomerReportable() {
        return customerReportable;
    }

    public void setCustomerReportable(String customerReportable) {
        this.customerReportable = customerReportable;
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

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

}

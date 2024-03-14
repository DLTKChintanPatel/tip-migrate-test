// LINT_TAG 6371B2C71B665E7A35708FC5B56E88DEC81BBD2A4349615105F2956BEAEEDCF0
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;


public class SnUpperLevelDTO {
    
    private long snUpperLevelPk;
    private long ulsn;
    private String ulSerialNumber;
    private String ulPartNumber;
    private BigDecimal ulRev;
    private String ulOperation;
    private String RStatus;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String ulPartRev;
    private String businessUnit;
    private long attachmentGrp;
    private Long ulConfigMtsn;
    private String deviceApproved;
    private String isConfigComplete;
    private String ulLotCode;
    private String ulDateCode;
    private String ulHeatCode;
    private String ulTraceCode;
    private String uidConfirmed;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateConfirmed;
    private String whoConfirmed;
    private String storedUid;
    private BigDecimal ulQuantity;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date configEffDate;
    private String workOrder;
    private String rawUid;
    private String concatenatedUid;
    private BigDecimal ulBomRev;
    private String systemVersion;
    private String systemRevision;
    private String lineReplaceableUnit;
    private String drawingRev;
    private String drawingNumber;
    private String ulReceiverNumber;
    private String customerReportable;
    private String ulPartPlanner;
    private String partDescription;
    private String partCriticality;
    private String externallyManaged;
    private String customerSerialNumber;
    private String inventoryItemNumber;
    
    private List<CustomDataDTO> additionalFields;
    //non DB fields
    private String traceByInventoryItemNumber; //from G_ITEM_MASTER

    public SnUpperLevelDTO(Object[] record) {
        ulsn = ((BigDecimal) record[0]).longValue();
        ulSerialNumber = (String) record[1];
        ulPartNumber = (String) record[2];
        ulRev = (BigDecimal) record[3];
        ulOperation = (String) record[4];
        RStatus = (String) record[5];
        whoModified = (String) record[6];
        dateModified = (Date) record[7];
        ulPartRev = (String) record[8];
        businessUnit = (String) record[9];
        attachmentGrp = record[10] != null? ((BigDecimal) record[10]).longValue() : null;
        ulConfigMtsn = record[11] != null? ((BigDecimal) record[11]).longValue() : null;
        deviceApproved = (String) record[12];
        isConfigComplete = (String) record[13];
        ulLotCode = (String) record[14];
        ulDateCode = (String) record[15];
        ulHeatCode = (String) record[16];
        ulTraceCode = (String) record[17];
        uidConfirmed = (String) record[18];
        dateConfirmed = (Date) record[19];
        whoConfirmed = (String) record[20];
        storedUid = (String) record[21];
        ulQuantity = (BigDecimal) record[22];
        configEffDate = (Date) record[23];
        workOrder = (String) record[24];
        rawUid = (String) record[25];
        concatenatedUid = (String) record[26];
        ulBomRev = (BigDecimal) record[27];
        systemVersion = (String) record[28];
        systemRevision = (String) record[29];
        lineReplaceableUnit = (String) record[30];
        drawingRev = (String) record[31];
        drawingNumber = (String) record[32];
        ulReceiverNumber = (String) record[33];
        customerReportable = (String) record[34];
        ulPartPlanner = (String) record[35];
        snUpperLevelPk = ((BigDecimal) record[36]).longValue();
        partDescription = (String) record[37];
        externallyManaged = (String) record[38];
        partCriticality = (String) record[39];
        customerSerialNumber = (String) record[40];
        inventoryItemNumber = (String) record[41];
    }

    public SnUpperLevelDTO() {
        
    }

    public long getSnUpperLevelPk() {
        return snUpperLevelPk;
    }

    public void setSnUpperLevelPk(long snUpperLevelPk) {
        this.snUpperLevelPk = snUpperLevelPk;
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

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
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

    public String getUlPartRev() {
        return ulPartRev;
    }

    public void setUlPartRev(String ulPartRev) {
        this.ulPartRev = ulPartRev;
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

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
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

    public String getLineReplaceableUnit() {
        return lineReplaceableUnit;
    }

    public void setLineReplaceableUnit(String lineReplaceableUnit) {
        this.lineReplaceableUnit = lineReplaceableUnit;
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

    public String getUlReceiverNumber() {
        return ulReceiverNumber;
    }

    public void setUlReceiverNumber(String ulReceiverNumber) {
        this.ulReceiverNumber = ulReceiverNumber;
    }

    public String getCustomerReportable() {
        return customerReportable;
    }

    public void setCustomerReportable(String customerReportable) {
        this.customerReportable = customerReportable;
    }

    public String getUlPartPlanner() {
        return ulPartPlanner;
    }

    public void setUlPartPlanner(String ulPartPlanner) {
        this.ulPartPlanner = ulPartPlanner;
    }

    public String getPartDescription() {
        return partDescription;
    }

    public void setPartDescription(String partDescription) {
        this.partDescription = partDescription;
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

    public String getCustomerSerialNumber() {
        return customerSerialNumber;
    }

    public void setCustomerSerialNumber(String customerSerialNumber) {
        this.customerSerialNumber = customerSerialNumber;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
    }
}

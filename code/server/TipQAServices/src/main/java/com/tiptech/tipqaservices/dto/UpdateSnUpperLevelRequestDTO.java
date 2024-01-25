// LINT_TAG C98EC76B1C9E829A270627B400B05226B412C50716D27D6E6253F714CEB294FF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Kasim
 */
public class UpdateSnUpperLevelRequestDTO {

    private long snUpperLevelPk;
    private long ulsn;
    private String ulSerialNumber;
    private String ulPartNumber;
    private BigDecimal ulRev;
    private String ulOperation;
    private String RStatus;
    private String whoModified;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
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
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateConfirmed;
    private String whoConfirmed;
    private String storedUid;
    private BigDecimal ulQuantity;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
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
    private String upperLevelComments;
    private boolean isUpperLevelCommentsChange;
    private String inventoryItemNumber;

    //flags
    private boolean isPnAccepted;
    private boolean isLotCodePnCombAccepted;
    private boolean isLotCodeAccepted;
    private boolean isTraceCodePnCombAccepted;
    private boolean isTraceCodeAccepted;
    private boolean isHeatCodePnCombAccepted;
    private boolean isHeatCodeAccepted;
    private boolean isDateCodePnCombAccepted;
    private boolean isDateCodeAccepted;
    private boolean isPnSnCombAccepted;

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

    public String getUpperLevelComments() {
        return upperLevelComments;
    }

    public void setUpperLevelComments(String upperLevelComments) {
        this.upperLevelComments = upperLevelComments;
    }

    public boolean getIsUpperLevelCommentsChange() {
        return isUpperLevelCommentsChange;
    }

    public void setIsUpperLevelCommentsChange(boolean isUpperLevelCommentsChange) {
        this.isUpperLevelCommentsChange = isUpperLevelCommentsChange;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public boolean isUpperLevelCommentsChange() {
        return isUpperLevelCommentsChange;
    }

    public void setUpperLevelCommentsChange(boolean upperLevelCommentsChange) {
        isUpperLevelCommentsChange = upperLevelCommentsChange;
    }

    public boolean isIsPnAccepted() {
        return isPnAccepted;
    }

    public void setIsPnAccepted(boolean isPnAccepted) {
        this.isPnAccepted = isPnAccepted;
    }

    public boolean isIsLotCodePnCombAccepted() {
        return isLotCodePnCombAccepted;
    }

    public void setIsLotCodePnCombAccepted(boolean isLotCodePnCombAccepted) {
        this.isLotCodePnCombAccepted = isLotCodePnCombAccepted;
    }

    public boolean isIsLotCodeAccepted() {
        return isLotCodeAccepted;
    }

    public void setIsLotCodeAccepted(boolean isLotCodeAccepted) {
        this.isLotCodeAccepted = isLotCodeAccepted;
    }

    public boolean isIsTraceCodePnCombAccepted() {
        return isTraceCodePnCombAccepted;
    }

    public void setIsTraceCodePnCombAccepted(boolean isTraceCodePnCombAccepted) {
        this.isTraceCodePnCombAccepted = isTraceCodePnCombAccepted;
    }

    public boolean isIsTraceCodeAccepted() {
        return isTraceCodeAccepted;
    }

    public void setIsTraceCodeAccepted(boolean isTraceCodeAccepted) {
        this.isTraceCodeAccepted = isTraceCodeAccepted;
    }

    public boolean isIsHeatCodePnCombAccepted() {
        return isHeatCodePnCombAccepted;
    }

    public void setIsHeatCodePnCombAccepted(boolean isHeatCodePnCombAccepted) {
        this.isHeatCodePnCombAccepted = isHeatCodePnCombAccepted;
    }

    public boolean isIsHeatCodeAccepted() {
        return isHeatCodeAccepted;
    }

    public void setIsHeatCodeAccepted(boolean isHeatCodeAccepted) {
        this.isHeatCodeAccepted = isHeatCodeAccepted;
    }

    public boolean isIsDateCodePnCombAccepted() {
        return isDateCodePnCombAccepted;
    }

    public void setIsDateCodePnCombAccepted(boolean isDateCodePnCombAccepted) {
        this.isDateCodePnCombAccepted = isDateCodePnCombAccepted;
    }

    public boolean isIsDateCodeAccepted() {
        return isDateCodeAccepted;
    }

    public void setIsDateCodeAccepted(boolean isDateCodeAccepted) {
        this.isDateCodeAccepted = isDateCodeAccepted;
    }

    public boolean isIsPnSnCombAccepted() {
        return isPnSnCombAccepted;
    }

    public void setIsPnSnCombAccepted(boolean isPnSnCombAccepted) {
        this.isPnSnCombAccepted = isPnSnCombAccepted;
    }


    @Override
    public String toString() {
        return "UpdateSnUpperLevelRequestDTO{" + "snUpperLevelPk=" + snUpperLevelPk + ", ulsn=" + ulsn + ", ulSerialNumber=" + ulSerialNumber + ", ulPartNumber=" + ulPartNumber + ", ulRev=" + ulRev + ", ulOperation=" + ulOperation + ", RStatus=" + RStatus + ", whoModified=" + whoModified + ", dateModified=" + dateModified + ", ulPartRev=" + ulPartRev + ", businessUnit=" + businessUnit + ", attachmentGrp=" + attachmentGrp + ", ulConfigMtsn=" + ulConfigMtsn + ", deviceApproved=" + deviceApproved + ", isConfigComplete=" + isConfigComplete + ", ulLotCode=" + ulLotCode + ", ulDateCode=" + ulDateCode + ", ulHeatCode=" + ulHeatCode + ", ulTraceCode=" + ulTraceCode + ", uidConfirmed=" + uidConfirmed + ", dateConfirmed=" + dateConfirmed + ", whoConfirmed=" + whoConfirmed + ", storedUid=" + storedUid + ", ulQuantity=" + ulQuantity + ", configEffDate=" + configEffDate + ", workOrder=" + workOrder + ", rawUid=" + rawUid + ", concatenatedUid=" + concatenatedUid + ", ulBomRev=" + ulBomRev + ", systemVersion=" + systemVersion + ", systemRevision=" + systemRevision + ", lineReplaceableUnit=" + lineReplaceableUnit + ", drawingRev=" + drawingRev + ", drawingNumber=" + drawingNumber + ", ulReceiverNumber=" + ulReceiverNumber + ", customerReportable=" + customerReportable + ", ulPartPlanner=" + ulPartPlanner + ", upperLevelComments=" + upperLevelComments + ", isUpperLevelCommentsChange=" + isUpperLevelCommentsChange + '}';
    }

    
}

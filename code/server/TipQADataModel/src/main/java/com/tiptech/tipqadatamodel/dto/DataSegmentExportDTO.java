// LINT_TAG 52AE4A6AEAFF5C5B6CBA24F2DBCB9A3BFB567B0DFAA1C6569A743A0FDD7F46B2
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;

public class DataSegmentExportDTO {
    private String workOrder;
    private String partNumber;
    private String partRev;
    private String routingRevision;  // TFS-2506375: Renamed from mrpRouteRev
    private String alternate;
    private Long stepOrder;
    private Long stepOrderSub;
    private String stepOrderDesc;
    private String operationCode;
    private String operationDesc;
    private long snTransHistSnsn;
    private String serialNum;
    private String lotCode;
    private String operator;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date opDateTime;
    private String workShift;
    private String deviceId;
    private String elementType;
    private Long elementRevision;
    private String elementLabel;
    private String attributes;
    private String textVal;
    private BigDecimal numberVal;
    private long textMtsn;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateVal;
    private String assetValue;
    private String batchNumber;
    private long stepSn;
    private long elementId;
    private String customDataCalcGrid;
    private String businessUnit;
    private long gOperationPk;
    private long gUiElementsPk;
    private String screenName;
    private long opCodeRevision;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date timeLapseDateTimeRowCompletionDate;
    private String spcDataEntryText;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date startTime;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date endTime;
    private Long elapsedTime;
    private String defaultSegmentLabel;

    public DataSegmentExportDTO() {

    }

    public DataSegmentExportDTO(Object[] element) throws SQLException {
        int i = 0;
        this.workOrder = (String) element[i++];
        this.partNumber = (String) element[i++];
        this.partRev = (String) element[i++];
        this.routingRevision = (String) element[i++];  // TFS-2506375: Renamed from mrpRouteRev
        this.alternate = (String) element[i++];
        this.stepOrder = element[i] != null ? ((BigDecimal) element[i]).longValue() : null;
        i++;
        this.stepOrderDesc = (String) element[i++];
        this.stepOrderSub = element[i] != null ? ((BigDecimal) element[i]).longValue() : null;
        i++;
        this.operationCode = (String) element[i++];
        this.operationDesc = (String) element[i++];
        this.snTransHistSnsn = element[i] != null ? ((BigDecimal) element[i]).longValue() : 0L;
        i++;
        this.serialNum = (String) element[i++];
        this.lotCode = (String) element[i++];
        this.operator = (String) element[i++];
        this.opDateTime = element[i] != null ? (Date) element[i] : null;
        i++;
        this.workShift = (String) element[i++];
        this.deviceId = (String) element[i++];
        this.elementType = (String) element[i++];
        this.elementRevision = element[i] != null ? ((BigDecimal) element[i]).longValue() : null;
        i++;
        this.elementLabel = (String) element[i++];

        //Attribute column value fetched as string in sql and fetched as clob in oracle
        if(element[i] != null && element[i].getClass() == String.class) {
            this.attributes = (String) element[i];
        } else if(element[i] != null) {
            Clob clobObject = (Clob) element[i];
            String clobString = clobObject.getSubString(1, (int) clobObject.length());
            this.attributes = clobString;
        }
        i++;
        this.textVal = (String) element[i++];
        this.numberVal = element[i] != null ? (BigDecimal) element[i] : null;
        i++;
        this.dateVal = element[i] != null ? (Date) element[i] : null;
        i++;
        this.textMtsn = element[i] != null ? ((BigDecimal) element[i]).longValue() : 0L;
        i++;
        this.assetValue = (String) element[i++];
        this.batchNumber = (String) element[i++];
        this.stepSn = element[i] != null ? ((BigDecimal) element[i]).longValue() : 0L;
        i++;
        this.elementId = element[i] != null ? ((BigDecimal) element[i]).longValue() : 0L;
        i++;
        this.businessUnit = (String) element[i++];
        this.gOperationPk = element[i] != null ? ((BigDecimal) element[i]).longValue() : 0L;
        i++;
        this.gUiElementsPk = element[i] != null ? ((BigDecimal) element[i]).longValue() : 0L;
        i++;
        this.screenName = (String) element[i++];
        this.opCodeRevision = element[i] != null ? ((BigDecimal) element[i]).longValue() : 0L;
        i++;
        this.startTime = element[i] != null ? (Date) element[i] : null;
        i++;
        this.endTime = element[i] != null ? (Date) element[i] : null;
        i++;
        this.elapsedTime = element[i] != null ? ((BigDecimal) element[i]).longValue() : null;
        i++;
        this.defaultSegmentLabel = (String) element[i];
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRev() {
        return partRev;
    }

    public void setPartRev(String partRev) {
        this.partRev = partRev;
    }

    // TFS-2506375: Renamed from getMrpRouteRev/setMrpRouteRev
    public String getRoutingRevision() {
        return routingRevision;
    }

    public void setRoutingRevision(String routingRevision) {
        this.routingRevision = routingRevision;
    }

    public String getAlternate() {
        return alternate;
    }

    public void setAlternate(String alternate) {
        this.alternate = alternate;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getStepOrderDesc() {
        return stepOrderDesc;
    }

    public void setStepOrderDesc(String stepOrderDesc) {
        this.stepOrderDesc = stepOrderDesc;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getOperationDesc() {
        return operationDesc;
    }

    public void setOperationDesc(String operationDesc) {
        this.operationDesc = operationDesc;
    }

    public long getSnTransHistSnsn() {
        return snTransHistSnsn;
    }

    public void setSnTransHistSnsn(long snTransHistSnsn) {
        this.snTransHistSnsn = snTransHistSnsn;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public Date getOpDateTime() {
        return opDateTime;
    }

    public void setOpDateTime(Date opDateTime) {
        this.opDateTime = opDateTime;
    }

    public String getWorkShift() {
        return workShift;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public String getDeviceId() {
        return deviceId;
    }

    public void setDeviceId(String deviceId) {
        this.deviceId = deviceId;
    }

    public String getElementType() {
        return elementType;
    }

    public void setElementType(String elementType) {
        this.elementType = elementType;
    }

    public Long getElementRevision() {
        return elementRevision;
    }

    public void setElementRevision(Long elementRevision) {
        this.elementRevision = elementRevision;
    }

    public String getElementLabel() {
        return elementLabel;
    }

    public void setElementLabel(String elementLabel) {
        this.elementLabel = elementLabel;
    }

    public String getAttributes() {
        return attributes;
    }

    public void setAttributes(String attributes) {
        this.attributes = attributes;
    }

    public String getTextVal() {
        return textVal;
    }

    public void setTextVal(String textVal) {
        this.textVal = textVal;
    }

    public BigDecimal getNumberVal() {
        return numberVal;
    }

    public void setNumberVal(BigDecimal numberVal) {
        this.numberVal = numberVal;
    }

    public long getTextMtsn() {
        return textMtsn;
    }

    public void setTextMtsn(long textMtsn) {
        this.textMtsn = textMtsn;
    }

    public Date getDateVal() {
        return dateVal;
    }

    public void setDateVal(Date dateVal) {
        this.dateVal = dateVal;
    }


    public String getAssetValue() {
        return assetValue;
    }

    public void setAssetValue(String assetValue) {
        this.assetValue = assetValue;
    }


    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public long getStepSn() {
        return stepSn;
    }

    public void setStepSn(long stepSn) {
        this.stepSn = stepSn;
    }

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public String getCustomDataCalcGrid() {
        return customDataCalcGrid;
    }

    public void setCustomDataCalcGrid(String customDataCalcGrid) {
        this.customDataCalcGrid = customDataCalcGrid;
    }


    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }


    public long getgOperationPk() {
        return gOperationPk;
    }

    public void setgOperationPk(long gOperationPk) {
        this.gOperationPk = gOperationPk;
    }

    public long getgUiElementsPk() {
        return gUiElementsPk;
    }

    public void setgUiElementsPk(long gUiElementsPk) {
        this.gUiElementsPk = gUiElementsPk;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public long getOpCodeRevision() {
        return opCodeRevision;
    }

    public void setOpCodeRevision(long opCodeRevision) {
        this.opCodeRevision = opCodeRevision;
    }

    public Date getTimeLapseDateTimeRowCompletionDate() {
        return timeLapseDateTimeRowCompletionDate;
    }

    public void setTimeLapseDateTimeRowCompletionDate(Date timeLapseDateTimeRowCompletionDate) {
        this.timeLapseDateTimeRowCompletionDate = timeLapseDateTimeRowCompletionDate;
    }

    public String getSpcDataEntryText() {
        return spcDataEntryText;
    }

    public void setSpcDataEntryText(String spcDataEntryText) {
        this.spcDataEntryText = spcDataEntryText;
    }

    public Date getStartTime() {
        return startTime;
    }

    public void setStartTime(Date startTime) {
        this.startTime = startTime;
    }

    public Date getEndTime() {
        return endTime;
    }

    public void setEndTime(Date endTime) {
        this.endTime = endTime;
    }

    public Long getElapsedTime() {
        return elapsedTime;
    }

    public void setElapsedTime(Long elapsedTime) {
        this.elapsedTime = elapsedTime;
    }

    public String getDefaultSegmentLabel() {
        return defaultSegmentLabel;
    }

    public void setDefaultSegmentLabel(String defaultSegmentLabel) {
        this.defaultSegmentLabel = defaultSegmentLabel;
    }


}

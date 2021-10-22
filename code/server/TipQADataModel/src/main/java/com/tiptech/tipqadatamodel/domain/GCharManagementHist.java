// LINT_TAG 53BCA9FFA10CE23916F41B615D375186AB065FE362FBC1567BAAF9E0389EE8EA
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class GCharManagementHist extends DomainBase {

    private long gCharManagementHistPk;
    private long gCharManagementPk;
    private String drawingNo;
    private String drawingRev;
    private String partNumber;
    private String partRevision;
    private String supplier;
    private String siteCode;
    private String customerNumber;
    private String manufacturer;
    private String poNumber;
    private Long poLine;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private String processCode;
    private String critStatus;
    private String critDesc;
    private String units2;
    private String firstarticle;
    private String engineering;
    private String lotByLot;
    private String periodicInsp;
    private String appliesToCertify;
    private String sourceInsp;
    private String planCode;
    private Long percentQty;
    private BigDecimal aql;
    private String classification;
    private String inspectionLevel;
    private String periodType;
    private String frequencyType;
    private Long frequency;
    private String quantityType;
    private BigDecimal quantity;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateExpires;
    private String businessUnit;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String rStatus;
    private long revision;
    private String fileName;
    private String isComplete;
    private BigDecimal decimalTol;
    private BigDecimal decimalTolX;
    private BigDecimal decimalTolXX;
    private BigDecimal decimalTolXXX;
    private BigDecimal angleTol;
    private BigDecimal angleTolX;
    private String xAxisSegmentStart;
    private String xAxisSegmentEnd;
    private String yAxisSegmentStart;
    private String yAxisSegmentEnd;
    private String inspectionType;
    private String uomType;

    public long getgCharManagementHistPk() {
        return gCharManagementHistPk;
    }

    public void setgCharManagementHistPk(long gCharManagementHistPk) {
        this.gCharManagementHistPk = gCharManagementHistPk;
    }

    public long getgCharManagementPk() {
        return gCharManagementPk;
    }

    public void setgCharManagementPk(long gCharManagementPk) {
        this.gCharManagementPk = gCharManagementPk;
    }

    public String getDrawingNo() {
        return drawingNo;
    }

    public void setDrawingNo(String drawingNo) {
        this.drawingNo = drawingNo;
    }

    public String getDrawingRev() {
        return drawingRev;
    }

    public void setDrawingRev(String drawingRev) {
        this.drawingRev = drawingRev;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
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

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getCritStatus() {
        return critStatus;
    }

    public void setCritStatus(String critStatus) {
        this.critStatus = critStatus;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public String getUnits2() {
        return units2;
    }

    public void setUnits2(String units2) {
        this.units2 = units2;
    }

    public String getFirstarticle() {
        return firstarticle;
    }

    public void setFirstarticle(String firstarticle) {
        this.firstarticle = firstarticle;
    }

    public String getEngineering() {
        return engineering;
    }

    public void setEngineering(String engineering) {
        this.engineering = engineering;
    }

    public String getLotByLot() {
        return lotByLot;
    }

    public void setLotByLot(String lotByLot) {
        this.lotByLot = lotByLot;
    }

    public String getPeriodicInsp() {
        return periodicInsp;
    }

    public void setPeriodicInsp(String periodicInsp) {
        this.periodicInsp = periodicInsp;
    }

    public String getAppliesToCertify() {
        return appliesToCertify;
    }

    public void setAppliesToCertify(String appliesToCertify) {
        this.appliesToCertify = appliesToCertify;
    }

    public String getSourceInsp() {
        return sourceInsp;
    }

    public void setSourceInsp(String sourceInsp) {
        this.sourceInsp = sourceInsp;
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }

    public Long getPercentQty() {
        return percentQty;
    }

    public void setPercentQty(Long percentQty) {
        this.percentQty = percentQty;
    }

    public BigDecimal getAql() {
        return aql;
    }

    public void setAql(BigDecimal aql) {
        this.aql = aql;
    }

    public String getClassification() {
        return classification;
    }

    public void setClassification(String classification) {
        this.classification = classification;
    }

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

    public String getPeriodType() {
        return periodType;
    }

    public void setPeriodType(String periodType) {
        this.periodType = periodType;
    }

    public String getFrequencyType() {
        return frequencyType;
    }

    public void setFrequencyType(String frequencyType) {
        this.frequencyType = frequencyType;
    }

    public Long getFrequency() {
        return frequency;
    }

    public void setFrequency(Long frequency) {
        this.frequency = frequency;
    }

    public String getQuantityType() {
        return quantityType;
    }

    public void setQuantityType(String quantityType) {
        this.quantityType = quantityType;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public Date getDateExpires() {
        return dateExpires;
    }

    public void setDateExpires(Date dateExpires) {
        this.dateExpires = dateExpires;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public String getIsComplete() {
        return isComplete;
    }

    public void setIsComplete(String isComplete) {
        this.isComplete = isComplete;
    }

    public BigDecimal getDecimalTolXX() {
        return decimalTolXX;
    }

    public void setDecimalTolXX(BigDecimal decimalTolXX) {
        this.decimalTolXX = decimalTolXX;
    }

    public BigDecimal getDecimalTolXXX() {
        return decimalTolXXX;
    }

    public void setDecimalTolXXX(BigDecimal decimalTolXXX) {
        this.decimalTolXXX = decimalTolXXX;
    }

    public BigDecimal getAngleTol() {
        return angleTol;
    }

    public void setAngleTol(BigDecimal angleTol) {
        this.angleTol = angleTol;
    }

    public String getxAxisSegmentStart() {
        return xAxisSegmentStart;
    }

    public void setxAxisSegmentStart(String xAxisSegmentStart) {
        this.xAxisSegmentStart = xAxisSegmentStart;
    }

    public String getxAxisSegmentEnd() {
        return xAxisSegmentEnd;
    }

    public void setxAxisSegmentEnd(String xAxisSegmentEnd) {
        this.xAxisSegmentEnd = xAxisSegmentEnd;
    }

    public String getyAxisSegmentStart() {
        return yAxisSegmentStart;
    }

    public void setyAxisSegmentStart(String yAxisSegmentStart) {
        this.yAxisSegmentStart = yAxisSegmentStart;
    }

    public String getyAxisSegmentEnd() {
        return yAxisSegmentEnd;
    }

    public void setyAxisSegmentEnd(String yAxisSegmentEnd) {
        this.yAxisSegmentEnd = yAxisSegmentEnd;
    }

    public BigDecimal getDecimalTol() {
        return decimalTol;
    }

    public void setDecimalTol(BigDecimal decimalTol) {
        this.decimalTol = decimalTol;
    }

    public BigDecimal getDecimalTolX() {
        return decimalTolX;
    }

    public void setDecimalTolX(BigDecimal decimalTolX) {
        this.decimalTolX = decimalTolX;
    }

    public BigDecimal getAngleTolX() {
        return angleTolX;
    }

    public void setAngleTolX(BigDecimal angleTolX) {
        this.angleTolX = angleTolX;
    }

    public String getInspectionType() {
        return inspectionType;
    }

    public void setInspectionType(String inspectionType) {
        this.inspectionType = inspectionType;
    }

    public String getUomType() {
        return uomType;
    }

    public void setUomType(String uomType) {
        this.uomType = uomType;
    }
}



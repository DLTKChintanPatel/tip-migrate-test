// LINT_TAG 5BF1B52CC455C16828248BA16217677C561012B2CECE0AC5649DCAF97BCA2CF8
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_CHAR_MANAGEMENT_HIST")
public class GCharManagementHist extends DomainBase {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_CHAR_MANAGEMENT_HIST_PK")
    private long gCharManagementHistPk;
    @Column(name = "G_CHAR_MANAGEMENT_PK", nullable = false)
    private long gCharManagementPk;
    @Column(name = "DRAWING_NO", nullable = false, length = 30)
    private String drawingNo;
    @Column(name = "DRAWING_REV", nullable = false, length = 10)
    private String drawingRev;
    @Column(name = "SUPPLIER", length = 30)
    private String supplier;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;
    @Column(name = "CUSTOMER_NUMBER", length = 30)
    private String customerNumber;
    @Column(name = "MANUFACTURER", length = 25)
    private String manufacturer;
    @Column(name = "PO_NUMBER", length = 20)
    private String poNumber;
    @Column(name = "PO_LINE")
    private Long poLine;
    @Column(name = "OPERATION_CODE", length = 15)
    private String operationCode;
    @Column(name = "STEP_ORDER")
    private Long stepOrder;
    @Column(name = "STEP_ORDER_SUB")
    private Long stepOrderSub;
    @Column(name = "PROCESS_CODE", length = 20)
    private String processCode;
    @Column(name = "CRIT_STATUS", length = 1)
    private String critStatus;
    @Column(name = "CRIT_DESC", length = 30)
    private String critDesc;
    @Column(name = "UNITS2", length = 4)
    private String units2;
    @Column(name = "FIRSTARTICLE", nullable = false, length = 1)
    private String firstarticle;
    @Column(name = "ENGINEERING", nullable = false, length = 1)
    private String engineering;
    @Column(name = "LOT_BY_LOT", nullable = false, length = 1)
    private String lotByLot;
    @Column(name = "PERIODIC_INSP", nullable = false, length = 1)
    private String periodicInsp;
    @Column(name = "APPLIES_TO_CERTIFY", nullable = false, length = 1)
    private String appliesToCertify;
    @Column(name = "SOURCE_INSP", nullable = false, length = 1)
    private String sourceInsp;
    @Column(name = "PLAN_CODE", length = 20)
    private String planCode;
    @Column(name = "PERCENT_QTY")
    private Long percentQty;
    @Column(name = "AQL")
    private BigDecimal aql;
    @Column(name = "CLASSIFICATION", length = 8)
    private String classification;
    @Column(name = "INSPECTION_LEVEL", length = 20)
    private String inspectionLevel;
    @Column(name = "PERIOD_TYPE", nullable = false, length = 1)
    private String periodType;
    @Column(name = "FREQUENCY_TYPE", length = 1)
    private String frequencyType;
    @Column(name = "FREQUENCY")
    private Long frequency;
    @Column(name = "QUANTITY_TYPE", length = 1)
    private String quantityType;
    @Column(name = "QUANTITY")
    private BigDecimal quantity;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "DATE_EXPIRES", length = 7)
    private Date dateExpires;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", nullable = false, length = 7)
    private Date dateModified;
    @Column(name = "WHO_MODIFIED", nullable = false, length = 8)
    private String whoModified;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "FILE_NAME", length = 255)
    private String fileName;
    @Column(name = "IS_COMPLETE", nullable = false, length = 1)
    private String isComplete;
    @Column(name = "DECIMAL_TOL")
    private BigDecimal decimalTol;
    @Column(name = "DECIMAL_TOL_X")
    private BigDecimal decimalTolX;
    @Column(name = "DECIMAL_TOL_XX")
    private BigDecimal decimalTolXX;
    @Column(name = "DECIMAL_TOL_XXX")
    private BigDecimal decimalTolXXX;
    @Column(name = "ANGLE_TOL")
    private BigDecimal angleTol;
    @Column(name = "ANGLE_TOL_X")
    private BigDecimal angleTolX;
    @Column(name = "X_AXIS_SEGMENT_START", length = 2)
    private String xAxisSegmentStart;
    @Column(name = "X_AXIS_SEGMENT_END", length = 2)
    private String xAxisSegmentEnd;
    @Column(name = "Y_AXIS_SEGMENT_START", length = 2)
    private String yAxisSegmentStart;
    @Column(name = "Y_AXIS_SEGMENT_END", length = 2)
    private String yAxisSegmentEnd;
    @Column(name = "INSPECTION_TYPE", length = 2)
    private String inspectionType;
    @Column(name = "UOM_TYPE", length = 1)
    private String uomType;
    @Column(name = "SENSITIVITY_LEVEL", nullable = false, length = 1)
    private String sensitivityLevel;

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

    public String getSensitivityLevel() {
        return sensitivityLevel;
    }

    public void setSensitivityLevel(String sensitivityLevel) {
        this.sensitivityLevel = sensitivityLevel;
    }
}


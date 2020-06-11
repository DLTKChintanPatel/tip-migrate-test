// LINT_TAG 938DE5C4234601C5B885C787B4811A24F81C1753921CA17EDD0A5561EF957F65
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author rs
 */
public class GtCriteriaDTO {
    private long critSn;
     private String toolNum;
     private String critCode;
     private long critRev;
     private String critDesc;
     private String measurementReq;
     private String alwNumValues;
     private Date critDate;
     private String whoModified;
     private BigDecimal specMin;
     private BigDecimal specMax;
     private BigDecimal target;
     private String newArticle;
     private String calArticle;
     private Long instMtsn;
     private Long critCodeOrder;
     private String skillLevel;
     private String classification;
     private long attachmentGrp;
     private String businessUnit;
     private String passFailRequired;
     private String units2;
     private String appliesToPmNewArticle;
     private String appliesToPmMonthly;
     private String appliesToPmQuarterly;
     private String appliesToPmSemiAnnual;
     private String appliesToPmAnnual;
     private long attachmentGrpTemplate;
     private String appliesToPmWeekly;
     private BigDecimal negativeTolerance;
     private BigDecimal bilateralTolerance;
     private BigDecimal positiveTolerance;
     private String measurementType;
     private String toleranceType;
     private String preloadQtyType;
     private Long numberRowsPerPiece;
     private long attachmentGrpViewable;
     private String gdtPrimary;
     private String gdtDescription;
     private String toolNumbersRequired;
     private Long minimumNumberToolsRequired;
     private String componentPartNumber;
     private String allowAttributeSpecs;
     private String appliesToPmUses;
     private String appliesToPmIntervals;
     private String critType;
     private Long minimumDecimalPrecision;

    public GtCriteriaDTO(long critSn, String critCode, long critRev, Long instMtsn, Long critCodeOrder, String skillLevel, long attachmentGrp, String businessUnit, String critType) {
        this.critSn = critSn;
        this.critCode = critCode;
        this.critRev = critRev;
        this.instMtsn = instMtsn;
        this.critCodeOrder = critCodeOrder;
        this.skillLevel = skillLevel;
        this.attachmentGrp = attachmentGrp;
        this.businessUnit = businessUnit;
        this.critType = critType;
    }

    public GtCriteriaDTO() {
    }
    

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public long getCritRev() {
        return critRev;
    }

    public void setCritRev(long critRev) {
        this.critRev = critRev;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public String getMeasurementReq() {
        return measurementReq;
    }

    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
    }

    public String getAlwNumValues() {
        return alwNumValues;
    }

    public void setAlwNumValues(String alwNumValues) {
        this.alwNumValues = alwNumValues;
    }

    public Date getCritDate() {
        return critDate;
    }

    public void setCritDate(Date critDate) {
        this.critDate = critDate;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public BigDecimal getSpecMin() {
        return specMin;
    }

    public void setSpecMin(BigDecimal specMin) {
        this.specMin = specMin;
    }

    public BigDecimal getSpecMax() {
        return specMax;
    }

    public void setSpecMax(BigDecimal specMax) {
        this.specMax = specMax;
    }

    public BigDecimal getTarget() {
        return target;
    }

    public void setTarget(BigDecimal target) {
        this.target = target;
    }

    public String getNewArticle() {
        return newArticle;
    }

    public void setNewArticle(String newArticle) {
        this.newArticle = newArticle;
    }

    public String getCalArticle() {
        return calArticle;
    }

    public void setCalArticle(String calArticle) {
        this.calArticle = calArticle;
    }

    public Long getInstMtsn() {
        return instMtsn;
    }

    public void setInstMtsn(Long instMtsn) {
        this.instMtsn = instMtsn;
    }

    public Long getCritCodeOrder() {
        return critCodeOrder;
    }

    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getClassification() {
        return classification;
    }

    public void setClassification(String classification) {
        this.classification = classification;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPassFailRequired() {
        return passFailRequired;
    }

    public void setPassFailRequired(String passFailRequired) {
        this.passFailRequired = passFailRequired;
    }

    public String getUnits2() {
        return units2;
    }

    public void setUnits2(String units2) {
        this.units2 = units2;
    }

    public String getAppliesToPmNewArticle() {
        return appliesToPmNewArticle;
    }

    public void setAppliesToPmNewArticle(String appliesToPmNewArticle) {
        this.appliesToPmNewArticle = appliesToPmNewArticle;
    }

    public String getAppliesToPmMonthly() {
        return appliesToPmMonthly;
    }

    public void setAppliesToPmMonthly(String appliesToPmMonthly) {
        this.appliesToPmMonthly = appliesToPmMonthly;
    }

    public String getAppliesToPmQuarterly() {
        return appliesToPmQuarterly;
    }

    public void setAppliesToPmQuarterly(String appliesToPmQuarterly) {
        this.appliesToPmQuarterly = appliesToPmQuarterly;
    }

    public String getAppliesToPmSemiAnnual() {
        return appliesToPmSemiAnnual;
    }

    public void setAppliesToPmSemiAnnual(String appliesToPmSemiAnnual) {
        this.appliesToPmSemiAnnual = appliesToPmSemiAnnual;
    }

    public String getAppliesToPmAnnual() {
        return appliesToPmAnnual;
    }

    public void setAppliesToPmAnnual(String appliesToPmAnnual) {
        this.appliesToPmAnnual = appliesToPmAnnual;
    }

    public long getAttachmentGrpTemplate() {
        return attachmentGrpTemplate;
    }

    public void setAttachmentGrpTemplate(long attachmentGrpTemplate) {
        this.attachmentGrpTemplate = attachmentGrpTemplate;
    }

    public String getAppliesToPmWeekly() {
        return appliesToPmWeekly;
    }

    public void setAppliesToPmWeekly(String appliesToPmWeekly) {
        this.appliesToPmWeekly = appliesToPmWeekly;
    }

    public BigDecimal getNegativeTolerance() {
        return negativeTolerance;
    }

    public void setNegativeTolerance(BigDecimal negativeTolerance) {
        this.negativeTolerance = negativeTolerance;
    }

    public BigDecimal getBilateralTolerance() {
        return bilateralTolerance;
    }

    public void setBilateralTolerance(BigDecimal bilateralTolerance) {
        this.bilateralTolerance = bilateralTolerance;
    }

    public BigDecimal getPositiveTolerance() {
        return positiveTolerance;
    }

    public void setPositiveTolerance(BigDecimal positiveTolerance) {
        this.positiveTolerance = positiveTolerance;
    }

    public String getMeasurementType() {
        return measurementType;
    }

    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    public String getToleranceType() {
        return toleranceType;
    }

    public void setToleranceType(String toleranceType) {
        this.toleranceType = toleranceType;
    }

    public String getPreloadQtyType() {
        return preloadQtyType;
    }

    public void setPreloadQtyType(String preloadQtyType) {
        this.preloadQtyType = preloadQtyType;
    }

    public Long getNumberRowsPerPiece() {
        return numberRowsPerPiece;
    }

    public void setNumberRowsPerPiece(Long numberRowsPerPiece) {
        this.numberRowsPerPiece = numberRowsPerPiece;
    }

    public long getAttachmentGrpViewable() {
        return attachmentGrpViewable;
    }

    public void setAttachmentGrpViewable(long attachmentGrpViewable) {
        this.attachmentGrpViewable = attachmentGrpViewable;
    }

    public String getGdtPrimary() {
        return gdtPrimary;
    }

    public void setGdtPrimary(String gdtPrimary) {
        this.gdtPrimary = gdtPrimary;
    }

    public String getGdtDescription() {
        return gdtDescription;
    }

    public void setGdtDescription(String gdtDescription) {
        this.gdtDescription = gdtDescription;
    }

    public String getToolNumbersRequired() {
        return toolNumbersRequired;
    }

    public void setToolNumbersRequired(String toolNumbersRequired) {
        this.toolNumbersRequired = toolNumbersRequired;
    }

    public Long getMinimumNumberToolsRequired() {
        return minimumNumberToolsRequired;
    }

    public void setMinimumNumberToolsRequired(Long minimumNumberToolsRequired) {
        this.minimumNumberToolsRequired = minimumNumberToolsRequired;
    }

    public String getComponentPartNumber() {
        return componentPartNumber;
    }

    public void setComponentPartNumber(String componentPartNumber) {
        this.componentPartNumber = componentPartNumber;
    }

    public String getAllowAttributeSpecs() {
        return allowAttributeSpecs;
    }

    public void setAllowAttributeSpecs(String allowAttributeSpecs) {
        this.allowAttributeSpecs = allowAttributeSpecs;
    }

    public String getAppliesToPmUses() {
        return appliesToPmUses;
    }

    public void setAppliesToPmUses(String appliesToPmUses) {
        this.appliesToPmUses = appliesToPmUses;
    }

    public String getAppliesToPmIntervals() {
        return appliesToPmIntervals;
    }

    public void setAppliesToPmIntervals(String appliesToPmIntervals) {
        this.appliesToPmIntervals = appliesToPmIntervals;
    }

    public Long getMinimumDecimalPrecision() {
        return minimumDecimalPrecision;
    }

    public void setMinimumDecimalPrecision(Long minimumDecimalPrecision) {
        this.minimumDecimalPrecision = minimumDecimalPrecision;
    }
}

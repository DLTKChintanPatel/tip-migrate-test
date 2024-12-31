// LINT_TAG 7CF5B591DFD742710326699FDD7946FE40A054B620916BD60537069BA84E7A52
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GtCritRequiredTools;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author CSD5596
 */
public class GtCalCriteriaSpecificCalibrationRequestDTO extends BaseDTO{

     private long gtCalCriteriaPk;
     private long critSn;
     private String toolNum;
     private String critCode;
     private long critRev;
     private String critDesc;
     private String measurementReq;
     private String alwNumValues;
     @JsonSerialize(using= UTCDateSerializer.class)
     @JsonDeserialize(using= UTCDateDeserializer.class)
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
     private Long minimumDecimalPrecision;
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
     private boolean isNew;
     private String instText;
     private String isInstTextRevised;
     private String useHist;
     private List<GtCritRequiredTools> requiredToolsList;
     private boolean active;
     private boolean reactivate;

    public List<GtCritRequiredTools> getRequiredToolsList() {
        return requiredToolsList;
    }

    public void setRequiredToolsList(List<GtCritRequiredTools> requiredToolsList) {
        this.requiredToolsList = requiredToolsList;
    }

    public String getUseHist() {
        return useHist;
    }

    public void setUseHist(String useHist) {
        this.useHist = useHist;
    }

    /**
     * @return the gtCalCriteriaPk
     */
    public long getGtCalCriteriaPk() {
        return gtCalCriteriaPk;
    }

    /**
     * @param gtCalCriteriaPk the gtCalCriteriaPk to set
     */
    public void setGtCalCriteriaPk(long gtCalCriteriaPk) {
        this.gtCalCriteriaPk = gtCalCriteriaPk;
    }

    /**
     * @return the critSn
     */
    public long getCritSn() {
        return critSn;
    }

    /**
     * @param critSn the critSn to set
     */
    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    /**
     * @return the toolNum
     */
    public String getToolNum() {
        return toolNum;
    }

    /**
     * @param toolNum the toolNum to set
     */
    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    /**
     * @return the critCode
     */
    public String getCritCode() {
        return critCode;
    }

    /**
     * @param critCode the critCode to set
     */
    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    /**
     * @return the critRev
     */
    public long getCritRev() {
        return critRev;
    }

    /**
     * @param critRev the critRev to set
     */
    public void setCritRev(long critRev) {
        this.critRev = critRev;
    }

    /**
     * @return the critDesc
     */
    public String getCritDesc() {
        return critDesc;
    }

    /**
     * @param critDesc the critDesc to set
     */
    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    /**
     * @return the measurementReq
     */
    public String getMeasurementReq() {
        return measurementReq;
    }

    /**
     * @param measurementReq the measurementReq to set
     */
    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
    }

    /**
     * @return the alwNumValues
     */
    public String getAlwNumValues() {
        return alwNumValues;
    }

    /**
     * @param alwNumValues the alwNumValues to set
     */
    public void setAlwNumValues(String alwNumValues) {
        this.alwNumValues = alwNumValues;
    }

    /**
     * @return the critDate
     */
    public Date getCritDate() {
        return critDate;
    }

    /**
     * @param critDate the critDate to set
     */
    public void setCritDate(Date critDate) {
        this.critDate = critDate;
    }

    /**
     * @return the whoModified
     */
    public String getWhoModified() {
        return whoModified;
    }

    /**
     * @param whoModified the whoModified to set
     */
    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    /**
     * @return the specMin
     */
    public BigDecimal getSpecMin() {
        return specMin;
    }

    /**
     * @param specMin the specMin to set
     */
    public void setSpecMin(BigDecimal specMin) {
        this.specMin = specMin;
    }

    /**
     * @return the specMax
     */
    public BigDecimal getSpecMax() {
        return specMax;
    }

    /**
     * @param specMax the specMax to set
     */
    public void setSpecMax(BigDecimal specMax) {
        this.specMax = specMax;
    }

    /**
     * @return the target
     */
    public BigDecimal getTarget() {
        return target;
    }

    /**
     * @param target the target to set
     */
    public void setTarget(BigDecimal target) {
        this.target = target;
    }

    /**
     * @return the newArticle
     */
    public String getNewArticle() {
        return newArticle;
    }

    /**
     * @param newArticle the newArticle to set
     */
    public void setNewArticle(String newArticle) {
        this.newArticle = newArticle;
    }

    /**
     * @return the calArticle
     */
    public String getCalArticle() {
        return calArticle;
    }

    /**
     * @param calArticle the calArticle to set
     */
    public void setCalArticle(String calArticle) {
        this.calArticle = calArticle;
    }

    /**
     * @return the instMtsn
     */
    public Long getInstMtsn() {
        return instMtsn;
    }

    /**
     * @param instMtsn the instMtsn to set
     */
    public void setInstMtsn(Long instMtsn) {
        this.instMtsn = instMtsn;
    }

    /**
     * @return the critCodeOrder
     */
    public Long getCritCodeOrder() {
        return critCodeOrder;
    }

    /**
     * @param critCodeOrder the critCodeOrder to set
     */
    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    /**
     * @return the skillLevel
     */
    public String getSkillLevel() {
        return skillLevel;
    }

    /**
     * @param skillLevel the skillLevel to set
     */
    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    /**
     * @return the classification
     */
    public String getClassification() {
        return classification;
    }

    /**
     * @param classification the classification to set
     */
    public void setClassification(String classification) {
        this.classification = classification;
    }

    /**
     * @return the attachmentGrp
     */
    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    /**
     * @param attachmentGrp the attachmentGrp to set
     */
    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    /**
     * @return the businessUnit
     */
    public String getBusinessUnit() {
        return businessUnit;
    }

    /**
     * @param businessUnit the businessUnit to set
     */
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    /**
     * @return the passFailRequired
     */
    public String getPassFailRequired() {
        return passFailRequired;
    }

    /**
     * @param passFailRequired the passFailRequired to set
     */
    public void setPassFailRequired(String passFailRequired) {
        this.passFailRequired = passFailRequired;
    }

    /**
     * @return the units2
     */
    public String getUnits2() {
        return units2;
    }

    /**
     * @param units2 the units2 to set
     */
    public void setUnits2(String units2) {
        this.units2 = units2;
    }

    /**
     * @return the appliesToPmNewArticle
     */
    public String getAppliesToPmNewArticle() {
        return appliesToPmNewArticle;
    }

    /**
     * @param appliesToPmNewArticle the appliesToPmNewArticle to set
     */
    public void setAppliesToPmNewArticle(String appliesToPmNewArticle) {
        this.appliesToPmNewArticle = appliesToPmNewArticle;
    }

    /**
     * @return the appliesToPmMonthly
     */
    public String getAppliesToPmMonthly() {
        return appliesToPmMonthly;
    }

    /**
     * @param appliesToPmMonthly the appliesToPmMonthly to set
     */
    public void setAppliesToPmMonthly(String appliesToPmMonthly) {
        this.appliesToPmMonthly = appliesToPmMonthly;
    }

    /**
     * @return the appliesToPmQuarterly
     */
    public String getAppliesToPmQuarterly() {
        return appliesToPmQuarterly;
    }

    /**
     * @param appliesToPmQuarterly the appliesToPmQuarterly to set
     */
    public void setAppliesToPmQuarterly(String appliesToPmQuarterly) {
        this.appliesToPmQuarterly = appliesToPmQuarterly;
    }

    /**
     * @return the appliesToPmSemiAnnual
     */
    public String getAppliesToPmSemiAnnual() {
        return appliesToPmSemiAnnual;
    }

    /**
     * @param appliesToPmSemiAnnual the appliesToPmSemiAnnual to set
     */
    public void setAppliesToPmSemiAnnual(String appliesToPmSemiAnnual) {
        this.appliesToPmSemiAnnual = appliesToPmSemiAnnual;
    }

    /**
     * @return the appliesToPmAnnual
     */
    public String getAppliesToPmAnnual() {
        return appliesToPmAnnual;
    }

    /**
     * @param appliesToPmAnnual the appliesToPmAnnual to set
     */
    public void setAppliesToPmAnnual(String appliesToPmAnnual) {
        this.appliesToPmAnnual = appliesToPmAnnual;
    }

    /**
     * @return the attachmentGrpTemplate
     */
    public long getAttachmentGrpTemplate() {
        return attachmentGrpTemplate;
    }

    /**
     * @param attachmentGrpTemplate the attachmentGrpTemplate to set
     */
    public void setAttachmentGrpTemplate(long attachmentGrpTemplate) {
        this.attachmentGrpTemplate = attachmentGrpTemplate;
    }

    /**
     * @return the appliesToPmWeekly
     */
    public String getAppliesToPmWeekly() {
        return appliesToPmWeekly;
    }

    /**
     * @param appliesToPmWeekly the appliesToPmWeekly to set
     */
    public void setAppliesToPmWeekly(String appliesToPmWeekly) {
        this.appliesToPmWeekly = appliesToPmWeekly;
    }

    /**
     * @return the negativeTolerance
     */
    public BigDecimal getNegativeTolerance() {
        return negativeTolerance;
    }

    /**
     * @param negativeTolerance the negativeTolerance to set
     */
    public void setNegativeTolerance(BigDecimal negativeTolerance) {
        this.negativeTolerance = negativeTolerance;
    }

    /**
     * @return the bilateralTolerance
     */
    public BigDecimal getBilateralTolerance() {
        return bilateralTolerance;
    }

    /**
     * @param bilateralTolerance the bilateralTolerance to set
     */
    public void setBilateralTolerance(BigDecimal bilateralTolerance) {
        this.bilateralTolerance = bilateralTolerance;
    }

    /**
     * @return the positiveTolerance
     */
    public BigDecimal getPositiveTolerance() {
        return positiveTolerance;
    }

    /**
     * @param positiveTolerance the positiveTolerance to set
     */
    public void setPositiveTolerance(BigDecimal positiveTolerance) {
        this.positiveTolerance = positiveTolerance;
    }

    public Long getMinimumDecimalPrecision() {
        return minimumDecimalPrecision;
    }

    public void setMinimumDecimalPrecision(Long minimumDecimalPrecision) {
        this.minimumDecimalPrecision = minimumDecimalPrecision;
    }

    /**
     * @return the measurementType
     */
    public String getMeasurementType() {
        return measurementType;
    }

    /**
     * @param measurementType the measurementType to set
     */
    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    /**
     * @return the toleranceType
     */
    public String getToleranceType() {
        return toleranceType;
    }

    /**
     * @param toleranceType the toleranceType to set
     */
    public void setToleranceType(String toleranceType) {
        this.toleranceType = toleranceType;
    }

    /**
     * @return the preloadQtyType
     */
    public String getPreloadQtyType() {
        return preloadQtyType;
    }

    /**
     * @param preloadQtyType the preloadQtyType to set
     */
    public void setPreloadQtyType(String preloadQtyType) {
        this.preloadQtyType = preloadQtyType;
    }

    /**
     * @return the numberRowsPerPiece
     */
    public Long getNumberRowsPerPiece() {
        return numberRowsPerPiece;
    }

    /**
     * @param numberRowsPerPiece the numberRowsPerPiece to set
     */
    public void setNumberRowsPerPiece(Long numberRowsPerPiece) {
        this.numberRowsPerPiece = numberRowsPerPiece;
    }

    /**
     * @return the attachmentGrpViewable
     */
    public long getAttachmentGrpViewable() {
        return attachmentGrpViewable;
    }

    /**
     * @param attachmentGrpViewable the attachmentGrpViewable to set
     */
    public void setAttachmentGrpViewable(long attachmentGrpViewable) {
        this.attachmentGrpViewable = attachmentGrpViewable;
    }

    /**
     * @return the gdtPrimary
     */
    public String getGdtPrimary() {
        return gdtPrimary;
    }

    /**
     * @param gdtPrimary the gdtPrimary to set
     */
    public void setGdtPrimary(String gdtPrimary) {
        this.gdtPrimary = gdtPrimary;
    }

    /**
     * @return the gdtDescription
     */
    public String getGdtDescription() {
        return gdtDescription;
    }

    /**
     * @param gdtDescription the gdtDescription to set
     */
    public void setGdtDescription(String gdtDescription) {
        this.gdtDescription = gdtDescription;
    }

    /**
     * @return the toolNumbersRequired
     */
    public String getToolNumbersRequired() {
        return toolNumbersRequired;
    }

    /**
     * @param toolNumbersRequired the toolNumbersRequired to set
     */
    public void setToolNumbersRequired(String toolNumbersRequired) {
        this.toolNumbersRequired = toolNumbersRequired;
    }

    /**
     * @return the minimumNumberToolsRequired
     */
    public Long getMinimumNumberToolsRequired() {
        return minimumNumberToolsRequired;
    }

    /**
     * @param minimumNumberToolsRequired the minimumNumberToolsRequired to set
     */
    public void setMinimumNumberToolsRequired(Long minimumNumberToolsRequired) {
        this.minimumNumberToolsRequired = minimumNumberToolsRequired;
    }

    /**
     * @return the componentPartNumber
     */
    public String getComponentPartNumber() {
        return componentPartNumber;
    }

    /**
     * @param componentPartNumber the componentPartNumber to set
     */
    public void setComponentPartNumber(String componentPartNumber) {
        this.componentPartNumber = componentPartNumber;
    }

    /**
     * @return the allowAttributeSpecs
     */
    public String getAllowAttributeSpecs() {
        return allowAttributeSpecs;
    }

    /**
     * @param allowAttributeSpecs the allowAttributeSpecs to set
     */
    public void setAllowAttributeSpecs(String allowAttributeSpecs) {
        this.allowAttributeSpecs = allowAttributeSpecs;
    }

    /**
     * @return the appliesToPmUses
     */
    public String getAppliesToPmUses() {
        return appliesToPmUses;
    }

    /**
     * @param appliesToPmUses the appliesToPmUses to set
     */
    public void setAppliesToPmUses(String appliesToPmUses) {
        this.appliesToPmUses = appliesToPmUses;
    }

    /**
     * @return the appliesToPmIntervals
     */
    public String getAppliesToPmIntervals() {
        return appliesToPmIntervals;
    }

    /**
     * @param appliesToPmIntervals the appliesToPmIntervals to set
     */
    public void setAppliesToPmIntervals(String appliesToPmIntervals) {
        this.appliesToPmIntervals = appliesToPmIntervals;
    }

    /**
     * @return the isNew
     */
  
 public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public String getInstText() {
        return instText;
    }

    public void setInstText(String instText) {
        this.instText = instText;
    }

    public String getIsInstTextRevised() {
        return isInstTextRevised;
    }

    public void setIsInstTextRevised(String isInstTextRevised) {
        this.isInstTextRevised = isInstTextRevised;
    }

    /**
    * @return active
    * */
    public boolean isActive() {
        return active;
    }

    /**
     * @param active to set active
     * */
    public void setActive(boolean active) {
        this.active = active;
    }

    /**
     * @return reactive
     * */
    public boolean isReactivate() {
        return reactivate;
    }

    /**
     * @param reactivate to set reactivate
     * */
    public void setReactivate(boolean reactivate) {
        this.reactivate = reactivate;
    }
}

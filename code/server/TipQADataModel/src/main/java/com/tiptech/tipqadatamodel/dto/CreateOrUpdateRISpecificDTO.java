// LINT_TAG 4E6A92CF3AF44E3C47CF6828B2F3C00F30D684AB9369E9362609AB02FB2DEEB5
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class CreateOrUpdateRISpecificDTO extends BaseRequestDTO{
    private String criteriaCode;
    private String samplingMethod;
    private Long samplingQtyOrPercent;
    private String inspectionLevel;
    private int minimumDecimalPrecision;
    private BigDecimal minimumCharacteristic;
    private BigDecimal negativeToleranceCharacteristic;
    private BigDecimal targetCharacteristic;
    private  BigDecimal bilateralToleranceCharacteristic;
    private BigDecimal maximumCharacteristic;
    private BigDecimal positiveToleranceCharacteristic;
    private String accountabilityType;
    private String showMeasurementLimits;
    private String criteriaDescription;
    private String measurementReq;
    private String appliesToFirstArticle;
    private String periodicInsp;
    private String appliesToCertify;
    private String sourceInsp;
    private String appliesToStandardLot;
    private String classificationCode;
    private String skillLevel;
    private String appliesToEngineering;
    private String defectLocation;
    private String referenceLocation;
    private String measurementType;
    private String toleranceControl;
    private String preLoadQtyType;
    private int specificRowsPerPiece;
    private String requireAssetNumberEntry;
    private int minimumNumberOfAssetsRequired;
    private String criteriaInstruction;
    private String partNumber;
    private String partRevision;
    private String supplier;
    private String siteCode;
    private String manufacturer;
    private String customerNumber;
    private String poNumber;
    private Long poLine;
    private Long frequency;
    private String frequencyType;
    private String quantityType;
    private BigDecimal quantity;
    private Date dateExpires;
    private Date dateNextLoad;
    private BigDecimal quantityCount;
    private String componentPartNumber;
    private List<RiCritRequiredTools> requiredAssetsList;
    private BigDecimal aqlLevel;
    private String periodType;

    public BigDecimal getAqlLevel() {
        return aqlLevel;
    }

    public void setAqlLevel(BigDecimal aqlLevel) {
        this.aqlLevel = aqlLevel;
    }

    public String getPeriodType() {
        return periodType;
    }

    public void setPeriodType(String periodType) {
        this.periodType = periodType;
    }


    public String getCriteriaCode() {
        return criteriaCode;
    }

    public void setCriteriaCode(String criteriaCode) {
        this.criteriaCode = criteriaCode;
    }

    public String getSamplingMethod() {
        return samplingMethod;
    }

    public void setSamplingMethod(String samplingMethod) {
        this.samplingMethod = samplingMethod;
    }

    public Long getSamplingQtyOrPercent() {
        return samplingQtyOrPercent;
    }

    public void setSamplingQtyOrPercent(Long samplingQtyOrPercent) {
        this.samplingQtyOrPercent = samplingQtyOrPercent;
    }

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

    public int getMinimumDecimalPrecision() {
        return minimumDecimalPrecision;
    }

    public void setMinimumDecimalPrecision(int minimumDecimalPrecision) {
        this.minimumDecimalPrecision = minimumDecimalPrecision;
    }

    public BigDecimal getMinimumCharacteristic() {
        return minimumCharacteristic;
    }

    public void setMinimumCharacteristic(BigDecimal minimumCharacteristic) {
        this.minimumCharacteristic = minimumCharacteristic;
    }

    public BigDecimal getNegativeToleranceCharacteristic() {
        return negativeToleranceCharacteristic;
    }

    public void setNegativeToleranceCharacteristic(BigDecimal negativeToleranceCharacteristic) {
        this.negativeToleranceCharacteristic = negativeToleranceCharacteristic;
    }

    public BigDecimal getTargetCharacteristic() {
        return targetCharacteristic;
    }

    public void setTargetCharacteristic(BigDecimal targetCharacteristic) {
        this.targetCharacteristic = targetCharacteristic;
    }

    public BigDecimal getBilateralToleranceCharacteristic() {
        return bilateralToleranceCharacteristic;
    }

    public void setBilateralToleranceCharacteristic(BigDecimal bilateralToleranceCharacteristic) {
        this.bilateralToleranceCharacteristic = bilateralToleranceCharacteristic;
    }

    public BigDecimal getMaximumCharacteristic() {
        return maximumCharacteristic;
    }

    public void setMaximumCharacteristic(BigDecimal maximumCharacteristic) {
        this.maximumCharacteristic = maximumCharacteristic;
    }

    public BigDecimal getPositiveToleranceCharacteristic() {
        return positiveToleranceCharacteristic;
    }

    public void setPositiveToleranceCharacteristic(BigDecimal positiveToleranceCharacteristic) {
        this.positiveToleranceCharacteristic = positiveToleranceCharacteristic;
    }

    public String getAccountabilityType() {
        return accountabilityType;
    }

    public void setAccountabilityType(String accountabilityType) {
        this.accountabilityType = accountabilityType;
    }

    public String getShowMeasurementLimits() {
        return showMeasurementLimits;
    }

    public void setShowMeasurementLimits(String showMeasurementLimits) {
        this.showMeasurementLimits = showMeasurementLimits;
    }

    public String getCriteriaDescription() {
        return criteriaDescription;
    }

    public void setCriteriaDescription(String criteriaDescription) {
        this.criteriaDescription = criteriaDescription;
    }

    public String getMeasurementReq() {
        return measurementReq;
    }

    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
    }

    public String getAppliesToFirstArticle() {
        return appliesToFirstArticle;
    }

    public void setAppliesToFirstArticle(String appliesToFirstArticle) {
        this.appliesToFirstArticle = appliesToFirstArticle;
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

    public String getAppliesToStandardLot() {
        return appliesToStandardLot;
    }

    public void setAppliesToStandardLot(String appliesToStandardLot) {
        this.appliesToStandardLot = appliesToStandardLot;
    }

    public String getClassificationCode() {
        return classificationCode;
    }

    public void setClassificationCode(String classificationCode) {
        this.classificationCode = classificationCode;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getAppliesToEngineering() {
        return appliesToEngineering;
    }

    public void setAppliesToEngineering(String appliesToEngineering) {
        this.appliesToEngineering = appliesToEngineering;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getReferenceLocation() {
        return referenceLocation;
    }

    public void setReferenceLocation(String referenceLocation) {
        this.referenceLocation = referenceLocation;
    }

    public String getMeasurementType() {
        return measurementType;
    }

    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    public String getToleranceControl() {
        return toleranceControl;
    }

    public void setToleranceControl(String toleranceControl) {
        this.toleranceControl = toleranceControl;
    }

    public String getPreLoadQtyType() {
        return preLoadQtyType;
    }

    public void setPreLoadQtyType(String preLoadQtyType) {
        this.preLoadQtyType = preLoadQtyType;
    }

    public int getSpecificRowsPerPiece() {
        return specificRowsPerPiece;
    }

    public void setSpecificRowsPerPiece(int specificRowsPerPiece) {
        this.specificRowsPerPiece = specificRowsPerPiece;
    }

    public String getRequireAssetNumberEntry() {
        return requireAssetNumberEntry;
    }

    public void setRequireAssetNumberEntry(String requireAssetNumberEntry) {
        this.requireAssetNumberEntry = requireAssetNumberEntry;
    }

    public int getMinimumNumberOfAssetsRequired() {
        return minimumNumberOfAssetsRequired;
    }

    public void setMinimumNumberOfAssetsRequired(int minimumNumberOfAssetsRequired) {
        this.minimumNumberOfAssetsRequired = minimumNumberOfAssetsRequired;
    }

    public String getCriteriaInstruction() {
        return criteriaInstruction;
    }

    public void setCriteriaInstruction(String criteriaInstruction) {
        this.criteriaInstruction = criteriaInstruction;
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

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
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

    public Long getFrequency() {
        return frequency;
    }

    public void setFrequency(Long frequency) {
        this.frequency = frequency;
    }

    public String getFrequencyType() {
        return frequencyType;
    }

    public void setFrequencyType(String frequencyType) {
        this.frequencyType = frequencyType;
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

    public Date getDateNextLoad() {
        return dateNextLoad;
    }

    public void setDateNextLoad(Date dateNextLoad) {
        this.dateNextLoad = dateNextLoad;
    }

    public BigDecimal getQuantityCount() {
        return quantityCount;
    }

    public void setQuantityCount(BigDecimal quantityCount) {
        this.quantityCount = quantityCount;
    }

    public String getComponentPartNumber() {
        return componentPartNumber;
    }

    public void setComponentPartNumber(String componentPartNumber) {
        this.componentPartNumber = componentPartNumber;
    }

    public List<RiCritRequiredTools> getRequiredAssetsList() {
        return requiredAssetsList;
    }

    public void setRequiredAssetsList(List<RiCritRequiredTools> requiredAssetsList) {
        this.requiredAssetsList = requiredAssetsList;
    }



}

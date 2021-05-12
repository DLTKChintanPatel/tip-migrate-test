package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class CreateOrUpdateRISpecificDTO {
    private String criteriaCode;
    private String businessUnit;
    private String rStatus;     //I for Deletion, A - For Active

    private Long samplingQtyOrPercent;    //Optional for Deletes
    private String criteriaDescription;     //Optional
    private String referenceLocation;       //Optional

    private String classificationCode;  //Needs validation if not null or empty
    private String skillLevel;          //Needs validation if not null or empty
    private String defectLocation;      //Needs validation if not null or empty
    private String accountabilityType;  //Needs validation if not null or empty
    private String samplingMethod;      //Needs validation and cannot be null
    private BigDecimal aqlLevel;        //Validate based on Sampling Method for not null or empty [Is a validation for correct value needed ???]
    private String inspectionLevel; //Validate based on Sampling Method for not null or empty [Is a validation for correct value needed ???]


    private String requireRevision = "F";
    private String prvntProcessingIfPriorCritAreIncomplete =  "F";
    private String appliesToFirstArticle = "T";
    private String appliesToStandardLot = "T";
    private String appliesToRework = "T";
    private String appliesToEngineering = "T";
    private String appliesToCertify = "T";
    private String sourceInsp = "T";
    private String machineCapable = "F";
    private String machineDataRetrievalMethod = "S";
    private String periodicInsp = "F";
    private String measurementType = "A";   //Default is A for attribute & V for variable
    private String measurementReq = "F";    //Default is F due to attribute and should be "T" for Variable
    private String showMeasurementLimits = "F"; //Default is F and is applicable only when measurementReq is T
    private String preLoadQtyType = "1";        // 1 for One row/criteria, M for Min sample quantity & S for specific no of rows/piece

    private int     specificRowsPerPiece;
    private String criteriaInstruction;
    private String requireAssetNumberEntry = "F"; //Default is "F"
    private int minimumNumberOfAssetsRequired = 0; //Default is 0
    private List<RiCritRequiredTools> requiredAssetsList = null;
    /** B for Bi-Lateral, U for uni-lateral, X for unilateral max only, N for unilateral min only,
     *  M for unilateral min/max, T for target only, D for data-collection and C for custom.
     *  The default value is T and is enabled/used only for variable measurement types with
     *  measurement required flag set as True.
     */
    private String toleranceControl;

    private int minimumDecimalPrecision = 1;           //Can take a value between 1 and 6
    private BigDecimal minimumCharacteristic;              //max="9999999.999999" min="-9999999.999999" Validate
    private BigDecimal negativeToleranceCharacteristic;    //max="9999999.999999" min="-9999999.999999" Validate
    private BigDecimal targetCharacteristic;               //max="9999999.999999" min="-9999999.999999" Validate
    private BigDecimal bilateralToleranceCharacteristic;   //max="9999999.999999" min="-9999999.999999" Validate
    private BigDecimal maximumCharacteristic;              //max="9999999.999999" min="-9999999.999999" Validate
    private BigDecimal positiveToleranceCharacteristic;    //max="9999999.999999" min="-9999999.999999" Validate

    private String approvedBy;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateApproved;
    private String completedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompleted;
    private String reviewApprovalComments;

    private String periodType;
    private String partNumber;
    private String partRevision;
    private String supplier;
    private String siteCode;
    private String customerNumber;
    private String manufacturer;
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

    public String getCriteriaCode() {
        return criteriaCode;
    }

    public void setCriteriaCode(String criteriaCode) {
        this.criteriaCode = criteriaCode;
    }

    public Long getSamplingQtyOrPercent() {
        return samplingQtyOrPercent;
    }

    public void setSamplingQtyOrPercent(Long samplingQtyOrPercent) {
        this.samplingQtyOrPercent = samplingQtyOrPercent;
    }

    public String getCriteriaDescription() {
        return criteriaDescription;
    }

    public void setCriteriaDescription(String criteriaDescription) {
        this.criteriaDescription = criteriaDescription;
    }

    public String getReferenceLocation() {
        return referenceLocation;
    }

    public void setReferenceLocation(String referenceLocation) {
        this.referenceLocation = referenceLocation;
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

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getAccountabilityType() {
        return accountabilityType;
    }

    public void setAccountabilityType(String accountabilityType) {
        this.accountabilityType = accountabilityType;
    }

    public String getSamplingMethod() {
        return samplingMethod;
    }

    public void setSamplingMethod(String samplingMethod) {
        this.samplingMethod = samplingMethod;
    }

    public BigDecimal getAqlLevel() {
        return aqlLevel;
    }

    public void setAqlLevel(BigDecimal aqlLevel) {
        this.aqlLevel = aqlLevel;
    }

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

    public String getRequireRevision() {
        return requireRevision;
    }

    public void setRequireRevision(String requireRevision) {
        this.requireRevision = requireRevision;
    }

    public String getPrvntProcessingIfPriorCritAreIncomplete() {
        return prvntProcessingIfPriorCritAreIncomplete;
    }

    public void setPrvntProcessingIfPriorCritAreIncomplete(String prvntProcessingIfPriorCritAreIncomplete) {
        this.prvntProcessingIfPriorCritAreIncomplete = prvntProcessingIfPriorCritAreIncomplete;
    }

    public String getAppliesToFirstArticle() {
        return appliesToFirstArticle;
    }

    public void setAppliesToFirstArticle(String appliesToFirstArticle) {
        this.appliesToFirstArticle = appliesToFirstArticle;
    }

    public String getAppliesToStandardLot() {
        return appliesToStandardLot;
    }

    public void setAppliesToStandardLot(String appliesToStandardLot) {
        this.appliesToStandardLot = appliesToStandardLot;
    }

    public String getAppliesToRework() {
        return appliesToRework;
    }

    public void setAppliesToRework(String appliesToRework) {
        this.appliesToRework = appliesToRework;
    }

    public String getAppliesToEngineering() {
        return appliesToEngineering;
    }

    public void setAppliesToEngineering(String appliesToEngineering) {
        this.appliesToEngineering = appliesToEngineering;
    }

    public String getMeasurementType() {
        return measurementType;
    }

    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    public String getMeasurementReq() {
        return measurementReq;
    }

    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
    }

    public String getShowMeasurementLimits() {
        return showMeasurementLimits;
    }

    public void setShowMeasurementLimits(String showMeasurementLimits) {
        this.showMeasurementLimits = showMeasurementLimits;
    }

    public String getPreLoadQtyType() {
        return preLoadQtyType;
    }

    public void setPreLoadQtyType(String preLoadQtyType) {
        this.preLoadQtyType = preLoadQtyType;
    }

    public String getCriteriaInstruction() {
        return criteriaInstruction;
    }

    public void setCriteriaInstruction(String criteriaInstruction) {
        this.criteriaInstruction = criteriaInstruction;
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

    public List<RiCritRequiredTools> getRequiredAssetsList() {
        return requiredAssetsList;
    }

    public void setRequiredAssetsList(List<RiCritRequiredTools> requiredAssetsList) {
        this.requiredAssetsList = requiredAssetsList;
    }

    public String getToleranceControl() {
        return toleranceControl;
    }

    public void setToleranceControl(String toleranceControl) {
        this.toleranceControl = toleranceControl;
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

    public String getApprovedBy() {
        return approvedBy;
    }

    public void setApprovedBy(String approvedBy) {
        this.approvedBy = approvedBy;
    }

    public Date getDateApproved() {
        return dateApproved;
    }

    public void setDateApproved(Date dateApproved) {
        this.dateApproved = dateApproved;
    }

    public String getCompletedBy() {
        return completedBy;
    }

    public void setCompletedBy(String completedBy) {
        this.completedBy = completedBy;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getReviewApprovalComments() {
        return reviewApprovalComments;
    }

    public void setReviewApprovalComments(String reviewApprovalComments) {
        this.reviewApprovalComments = reviewApprovalComments;
    }

    public int getSpecificRowsPerPiece() {
        return specificRowsPerPiece;
    }

    public void setSpecificRowsPerPiece(int specificRowsPerPiece) {
        this.specificRowsPerPiece = specificRowsPerPiece;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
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

    public String getMachineCapable() {
        return machineCapable;
    }

    public void setMachineCapable(String machineCapable) {
        this.machineCapable = machineCapable;
    }

    public String getMachineDataRetrievalMethod() {
        return machineDataRetrievalMethod;
    }

    public void setMachineDataRetrievalMethod(String machineDataRetrievalMethod) {
        this.machineDataRetrievalMethod = machineDataRetrievalMethod;
    }

    public String getPeriodicInsp() {
        return periodicInsp;
    }

    public void setPeriodicInsp(String periodicInsp) {
        this.periodicInsp = periodicInsp;
    }

    public String getPeriodType() {
        return periodType;
    }

    public void setPeriodType(String periodType) {
        this.periodType = periodType;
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

    @Override
    public String toString() {
        return "CreateOrUpdateRISpecificDTO{" +
                "criteriaCode='" + criteriaCode + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", rStatus='" + rStatus + '\'' +
                ", samplingQtyOrPercent=" + samplingQtyOrPercent +
                ", criteriaDescription='" + criteriaDescription + '\'' +
                ", referenceLocation='" + referenceLocation + '\'' +
                ", classificationCode='" + classificationCode + '\'' +
                ", skillLevel='" + skillLevel + '\'' +
                ", defectLocation='" + defectLocation + '\'' +
                ", accountabilityType='" + accountabilityType + '\'' +
                ", samplingMethod='" + samplingMethod + '\'' +
                ", aqlLevel=" + aqlLevel +
                ", inspectionLevel='" + inspectionLevel + '\'' +
                ", requireRevision='" + requireRevision + '\'' +
                ", prvntProcessingIfPriorCritAreIncomplete='" + prvntProcessingIfPriorCritAreIncomplete + '\'' +
                ", appliesToFirstArticle='" + appliesToFirstArticle + '\'' +
                ", appliesToStandardLot='" + appliesToStandardLot + '\'' +
                ", appliesToRework='" + appliesToRework + '\'' +
                ", appliesToEngineering='" + appliesToEngineering + '\'' +
                ", appliesToCertify='" + appliesToCertify + '\'' +
                ", sourceInsp='" + sourceInsp + '\'' +
                ", machineCapable='" + machineCapable + '\'' +
                ", machineDataRetrievalMethod='" + machineDataRetrievalMethod + '\'' +
                ", periodicInsp='" + periodicInsp + '\'' +
                ", measurementType='" + measurementType + '\'' +
                ", measurementReq='" + measurementReq + '\'' +
                ", showMeasurementLimits='" + showMeasurementLimits + '\'' +
                ", preLoadQtyType='" + preLoadQtyType + '\'' +
                ", specificRowsPerPiece=" + specificRowsPerPiece +
                ", criteriaInstruction='" + criteriaInstruction + '\'' +
                ", requireAssetNumberEntry='" + requireAssetNumberEntry + '\'' +
                ", minimumNumberOfAssetsRequired=" + minimumNumberOfAssetsRequired +
                ", requiredAssetsList=" + requiredAssetsList +
                ", toleranceControl='" + toleranceControl + '\'' +
                ", minimumDecimalPrecision=" + minimumDecimalPrecision +
                ", minimumCharacteristic=" + minimumCharacteristic +
                ", negativeToleranceCharacteristic=" + negativeToleranceCharacteristic +
                ", targetCharacteristic=" + targetCharacteristic +
                ", bilateralToleranceCharacteristic=" + bilateralToleranceCharacteristic +
                ", maximumCharacteristic=" + maximumCharacteristic +
                ", positiveToleranceCharacteristic=" + positiveToleranceCharacteristic +
                ", approvedBy='" + approvedBy + '\'' +
                ", dateApproved=" + dateApproved +
                ", completedBy='" + completedBy + '\'' +
                ", dateCompleted=" + dateCompleted +
                ", reviewApprovalComments='" + reviewApprovalComments + '\'' +
                ", periodType='" + periodType + '\'' +
                ", partNumber='" + partNumber + '\'' +
                ", partRevision='" + partRevision + '\'' +
                ", supplier='" + supplier + '\'' +
                ", siteCode='" + siteCode + '\'' +
                ", customerNumber='" + customerNumber + '\'' +
                ", manufacturer='" + manufacturer + '\'' +
                ", poNumber='" + poNumber + '\'' +
                ", poLine=" + poLine +
                ", frequency=" + frequency +
                ", frequencyType='" + frequencyType + '\'' +
                ", quantityType='" + quantityType + '\'' +
                ", quantity=" + quantity +
                ", dateExpires=" + dateExpires +
                ", dateNextLoad=" + dateNextLoad +
                ", quantityCount=" + quantityCount +
                ", componentPartNumber='" + componentPartNumber + '\'' +
                '}';
    }
}

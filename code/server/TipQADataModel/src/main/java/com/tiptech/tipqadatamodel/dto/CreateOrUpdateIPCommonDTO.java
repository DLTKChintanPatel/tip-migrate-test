// LINT_TAG 7A7E811B55D4F77A61F3DFDE9DC459C6B56C0F6A5887061752891D7248097249
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.IpCritRequiredTools;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import java.util.Objects;


/**
 * DM Template Toolbar, Visible Attachments, GD&T, Flow results to SPC, Machine Data capability are not supported.
 * Crit Code and BU are the Composite primary keys
 */
public class CreateOrUpdateIPCommonDTO extends BaseRequestDTO {

    private String criteriaCode;
    //private String businessUnit;
    //private String rStatus;     //I for Deletion, A - For Active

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
    private String measurementType = "A";   //Default is A for attribute & V for variable
    private String measurementReq = "F";    //Default is F due to attribute and should be "T" for Variable
    private String showMeasurementLimits = "F"; //Default is F and is applicable only when measurementReq is T
    private String preLoadQtyType = "1";        // 1 for One row/criteria, M for Min sample quantity & S for specific no of rows/piece
    private int     specificRowsPerPiece;
    private String criteriaInstruction;
    private String requireAssetNumberEntry = "F"; //Default is "F"
    private int minimumNumberOfAssetsRequired = 0; //Default is 0
    //private Map<String, String> assetNumberOrFamilyByAssetTypeMap = null;   //Default is NULL.
    private List<IpCritRequiredTools> requiredAssetsList = null;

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
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateApproved;
    private String completedBy;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateCompleted;
    private String reviewApprovalComments;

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

    public List<IpCritRequiredTools> getRequiredAssetsList() {
        return requiredAssetsList;
    }

    public void setRequiredAssetsList(List<IpCritRequiredTools> requiredAssetsList) {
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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        CreateOrUpdateIPCommonDTO that = (CreateOrUpdateIPCommonDTO) o;
        return minimumNumberOfAssetsRequired == that.minimumNumberOfAssetsRequired && minimumDecimalPrecision == that.minimumDecimalPrecision && criteriaCode.equals(that.criteriaCode) && getBusinessUnit().equals(that.getBusinessUnit()) && Objects.equals(getrStatus(), that.getrStatus()) && samplingQtyOrPercent.equals(that.samplingQtyOrPercent) && Objects.equals(criteriaDescription, that.criteriaDescription) && Objects.equals(referenceLocation, that.referenceLocation) && Objects.equals(classificationCode, that.classificationCode) && Objects.equals(skillLevel, that.skillLevel) && Objects.equals(defectLocation, that.defectLocation) && Objects.equals(accountabilityType, that.accountabilityType) && samplingMethod.equals(that.samplingMethod) && Objects.equals(aqlLevel, that.aqlLevel) && Objects.equals(inspectionLevel, that.inspectionLevel) && Objects.equals(requireRevision, that.requireRevision) && Objects.equals(prvntProcessingIfPriorCritAreIncomplete, that.prvntProcessingIfPriorCritAreIncomplete) && Objects.equals(appliesToFirstArticle, that.appliesToFirstArticle) && Objects.equals(appliesToStandardLot, that.appliesToStandardLot) && Objects.equals(appliesToRework, that.appliesToRework) && Objects.equals(appliesToEngineering, that.appliesToEngineering) && Objects.equals(measurementType, that.measurementType) && Objects.equals(measurementReq, that.measurementReq) && Objects.equals(showMeasurementLimits, that.showMeasurementLimits) && Objects.equals(preLoadQtyType, that.preLoadQtyType) && Objects.equals(criteriaInstruction, that.criteriaInstruction) && Objects.equals(requireAssetNumberEntry, that.requireAssetNumberEntry) && Objects.equals(requiredAssetsList, that.getRequiredAssetsList()) && Objects.equals(toleranceControl, that.toleranceControl) && Objects.equals(minimumCharacteristic, that.minimumCharacteristic) && Objects.equals(negativeToleranceCharacteristic, that.negativeToleranceCharacteristic) && Objects.equals(targetCharacteristic, that.targetCharacteristic) && Objects.equals(bilateralToleranceCharacteristic, that.bilateralToleranceCharacteristic) && Objects.equals(maximumCharacteristic, that.maximumCharacteristic) && Objects.equals(positiveToleranceCharacteristic, that.positiveToleranceCharacteristic);
    }

    @Override
    public int hashCode() {
        return Objects.hash(criteriaCode, getBusinessUnit(), getrStatus(), samplingQtyOrPercent, criteriaDescription, referenceLocation, classificationCode, skillLevel, defectLocation, accountabilityType, samplingMethod, aqlLevel, inspectionLevel, requireRevision, prvntProcessingIfPriorCritAreIncomplete, appliesToFirstArticle, appliesToStandardLot, appliesToRework, appliesToEngineering, measurementType, measurementReq, showMeasurementLimits, preLoadQtyType, criteriaInstruction, requireAssetNumberEntry, minimumNumberOfAssetsRequired, requiredAssetsList, toleranceControl, minimumDecimalPrecision, minimumCharacteristic, negativeToleranceCharacteristic, targetCharacteristic, bilateralToleranceCharacteristic, maximumCharacteristic, positiveToleranceCharacteristic);
    }

    @Override
    public String toString() {
        return "CreateOrUpdateIPCommonDTO{" +
                "criteriaCode='" + criteriaCode + '\'' +
                ", businessUnit='" + getBusinessUnit() + '\'' +
                ", rStatus='" + getrStatus() + '\'' +
                ", samplingQtyOrPercent='" + samplingQtyOrPercent + '\'' +
                ", criteriaDescription='" + criteriaDescription + '\'' +
                ", referenceLocation='" + referenceLocation + '\'' +
                ", classificationCode='" + classificationCode + '\'' +
                ", skillLevel='" + skillLevel + '\'' +
                ", defectLocation='" + defectLocation + '\'' +
                ", accountabilityType='" + accountabilityType + '\'' +
                ", samplingMethod='" + samplingMethod + '\'' +
                ", aqlLevel='" + aqlLevel + '\'' +
                ", inspectionLevel='" + inspectionLevel + '\'' +
                ", requireRevision='" + requireRevision + '\'' +
                ", prvntProcessingIfPriorCritAreIncomplete='" + prvntProcessingIfPriorCritAreIncomplete + '\'' +
                ", appliesToFirstArticle='" + appliesToFirstArticle + '\'' +
                ", appliesToStandardLot='" + appliesToStandardLot + '\'' +
                ", appliesToRework='" + appliesToRework + '\'' +
                ", appliesToEngineering='" + appliesToEngineering + '\'' +
                ", measurementType='" + measurementType + '\'' +
                ", measurementReq='" + measurementReq + '\'' +
                ", showMeasurementLimits='" + showMeasurementLimits + '\'' +
                ", preLoadQtyType='" + preLoadQtyType + '\'' +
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
                '}';
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate();
        if (this.getCriteriaCode() == null || this.getBusinessUnit() == null || this.getrStatus() == null) {
            String message = "Create or Update IP Common criteria request expects a value for the following : \nReceived the values :\nCriteria Code : " + getCriteriaCode()
                    + ":\nBusiness Unit : " + getBusinessUnit()
                    + ":\nRecord Status : " + getrStatus();
            result = false;
            throw new IllegalArgumentException(message);
        } else {
            result = true;
        }
        return result;
    }
}

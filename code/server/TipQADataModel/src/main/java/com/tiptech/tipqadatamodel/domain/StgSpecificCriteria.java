// LINT_TAG 91D88564E19362A8D288DBFD0C5F69A776D0579436B3E2E2AE19D2E3D8062D9C

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import java.math.BigDecimal;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;
import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_SPECIFIC_CRITERIA")
public class StgSpecificCriteria extends StgMasterBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "STG_SPECIFIC_CRITERIA_ID")
    private long stgSpecificCriteriaId;
    @Column(name = "APPLIES_TO_IP", nullable = false, length = 1)
    private String appliesToIp;
    @Column(name = "APPLIES_TO_RI", nullable = false, length = 1)
    private String appliesToRi;
    @Column(name = "ACCOUNTABILITY", nullable = false, length = 1)
    private String accountability;
    @Column(name = "ALLOW_ATTRIBUTE_SPECS", nullable = false, length = 1)
    private String allowAttributeSpecs;
    @Column(name = "APPLIES_TO_CERTIFY", nullable = false, length = 1)
    private String appliesToCertify;
    @Column(name = "AQL")
    private BigDecimal aql;
    @Column(name = "BILATERAL_TOLERANCE")
    private BigDecimal bilateralTolerance;
    @Column(name = "CLASSIFICATION", length = 8)
    private String classification;
    @Column(name = "COMPONENT_PART_NUMBER", length = 50)
    private String componentPartNumber;
    @Column(name = "CRIT_CODE", nullable = false, length = 20)
    private String critCode;
    @Column(name = "CRIT_DESC", length = 30)
    private String critDesc;
    @Column(name = "DATE_EXPIRES", length = 7)
    private Date dateExpires;
    @Column(name = "DEFECT_LOCATION", length = 25)
    private String defectLocation;
    @Column(name = "DISPLAY_ORDER")
    private Long displayOrder;
    @Column(name = "ENGINEERING", nullable = false, length = 1)
    private String engineering;
    @Column(name = "FIRSTARTICLE", nullable = false, length = 1)
    private String firstarticle;
    @Column(name = "FORCE_COMP_REPLACEMENT_COUNT")
    private Long forceCompReplacementCount;
    @Column(name = "FREQUENCY")
    private Long frequency;
    @Column(name = "FREQUENCY_TYPE", length = 1)
    private String frequencyType;
    @Column(name = "INSPECTION_LEVEL", length = 20)
    private String inspectionLevel;
    @Lob
    @Column(name = "INSTRUCTION_TEXT")
    private Clob instructionTextClob;
    @Column(name = "LOT_BY_LOT", nullable = false, length = 1)
    private String lotByLot;
    @Column(name = "MANUFACTURER", length = 25)
    private String manufacturer;
    @Column(name = "MEASUREMENT_REQ", nullable = false, length = 1)
    private String measurementReq;
    @Column(name = "MEASUREMENT_TYPE", nullable = false, length = 1)
    private String measurementType;
    @Column(name = "MIN_DECIMAL_PRECISION")
    private Long minimumDecimalPrecision;
    @Column(name = "MINIMUM_NUMBER_TOOLS_REQUIRED")
    private Long minimumNumberToolsRequired;
    @Column(name = "NEGATIVE_TOLERANCE")
    private BigDecimal negativeTolerance;
    @Column(name = "NUMBER_ROWS_PER_PIECE")
    private Long numberRowsPerPiece;
    @Column(name = "OPERATION_CODE", length = 15)
    private String operationCode;
    @Column(name = "PART_NUMBER", length = 50)
    private String partNumber;
    @Column(name = "PART_REVISION", length = 20)
    private String partRevision;
    @Column(name = "PERCENT_QTY")
    private Long percentQty;
    @Column(name = "PERIODIC_INSP", nullable = false, length = 1)
    private String periodicInsp;
    @Column(name = "PERIOD_TYPE", nullable = false, length = 1)
    private String periodType;
    @Column(name = "PLAN_CODE", length = 20)
    private String planCode;
    @Column(name = "PO_LINE")
    private Long poLine;
    @Column(name = "PO_NUMBER", length = 20)
    private String poNumber;
    @Column(name = "POSITIVE_TOLERANCE")
    private BigDecimal positiveTolerance;
    @Column(name = "PRELOAD_QTY_TYPE", length = 1)
    private String preloadQtyType;
    @Column(name = "PROCESS_CODE", length = 20)
    private String processCode;
    @Column(name = "QUANTITY")
    private BigDecimal quantity;
    @Column(name = "QUANTITY_TYPE", length = 1)
    private String quantityType;
    @Column(name = "REFERENCE_LOCATION", length = 20)
    private String referenceLocation;
    @Column(name = "REWORK", nullable = false, length = 1)
    private String rework;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;
    @Column(name = "SKILL_LEVEL", length = 10)
    private String skillLevel;
    @Column(name = "SOURCE_INSP", nullable = false, length = 1)
    private String sourceInsp;
    @Column(name = "SPEC_MAX")
    private BigDecimal specMax;
    @Column(name = "SPEC_MIN")
    private BigDecimal specMin;
    @Column(name = "STEP_ORDER")
    private Long stepOrder;
    @Column(name = "SUPPLIER", length = 30)
    private String supplier;
    @Column(name = "TARGET")
    private BigDecimal target;
    @Column(name = "TOLERANCE_TYPE", nullable = false, length = 1)
    private String toleranceType;
    @Column(name = "TOOL_NUMBERS_REQUIRED", nullable = false, length = 1)
    private String toolNumbersRequired;
    @Column(name = "UNITS2", length = 4)
    private String units2;
    @Column(name = "PRVNT_IF_PRIOR_CRIT_INCMP", nullable = false, length = 1)
    private String prvntIfPriorCritIncmp;
    @Column(name = "REQUIRE_REVISION", nullable = false, length = 1)
    private String requireRevision;
    
    //Non-db Field
    
    @Transient
    private String instructionText;

    public long getStgSpecificCriteriaId() {
        return stgSpecificCriteriaId;
    }

    public void setStgSpecificCriteriaId(long stgSpecificCriteriaId) {
        this.stgSpecificCriteriaId = stgSpecificCriteriaId;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToRi() {
        return appliesToRi;
    }

    public void setAppliesToRi(String appliesToRi) {
        this.appliesToRi = appliesToRi;
    }

    public String getAccountability() {
        return accountability;
    }

    public void setAccountability(String accountability) {
        this.accountability = accountability;
    }

    public String getAllowAttributeSpecs() {
        return allowAttributeSpecs;
    }

    public void setAllowAttributeSpecs(String allowAttributeSpecs) {
        this.allowAttributeSpecs = allowAttributeSpecs;
    }

    public String getAppliesToCertify() {
        return appliesToCertify;
    }

    public void setAppliesToCertify(String appliesToCertify) {
        this.appliesToCertify = appliesToCertify;
    }

    public BigDecimal getAql() {
        return aql;
    }

    public void setAql(BigDecimal aql) {
        this.aql = aql;
    }

    public BigDecimal getBilateralTolerance() {
        return bilateralTolerance;
    }

    public void setBilateralTolerance(BigDecimal bilateralTolerance) {
        this.bilateralTolerance = bilateralTolerance;
    }

    public String getClassification() {
        return classification;
    }

    public void setClassification(String classification) {
        this.classification = classification;
    }

    public String getComponentPartNumber() {
        return componentPartNumber;
    }

    public void setComponentPartNumber(String componentPartNumber) {
        this.componentPartNumber = componentPartNumber;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public Date getDateExpires() {
        return dateExpires;
    }

    public void setDateExpires(Date dateExpires) {
        this.dateExpires = dateExpires;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public Long getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Long displayOrder) {
        this.displayOrder = displayOrder;
    }

    public String getEngineering() {
        return engineering;
    }

    public void setEngineering(String engineering) {
        this.engineering = engineering;
    }

    public String getFirstarticle() {
        return firstarticle;
    }

    public void setFirstarticle(String firstarticle) {
        this.firstarticle = firstarticle;
    }

    public Long getForceCompReplacementCount() {
        return forceCompReplacementCount;
    }

    public void setForceCompReplacementCount(Long forceCompReplacementCount) {
        this.forceCompReplacementCount = forceCompReplacementCount;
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

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

    public Clob getInstructionTextClob() {
        return instructionTextClob;
    }

    public void setInstructionTextClob(Clob instructionTextClob) throws SQLException {
        this.instructionTextClob = instructionTextClob;
        this.instructionText = clobToString(instructionTextClob);
    }

    public String getLotByLot() {
        return lotByLot;
    }

    public void setLotByLot(String lotByLot) {
        this.lotByLot = lotByLot;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getMeasurementReq() {
        return measurementReq;
    }

    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
    }

    public String getMeasurementType() {
        return measurementType;
    }

    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    public Long getMinimumDecimalPrecision() {
        return minimumDecimalPrecision;
    }

    public void setMinimumDecimalPrecision(Long minimumDecimalPrecision) {
        this.minimumDecimalPrecision = minimumDecimalPrecision;
    }

    public Long getMinimumNumberToolsRequired() {
        return minimumNumberToolsRequired;
    }

    public void setMinimumNumberToolsRequired(Long minimumNumberToolsRequired) {
        this.minimumNumberToolsRequired = minimumNumberToolsRequired;
    }

    public BigDecimal getNegativeTolerance() {
        return negativeTolerance;
    }

    public void setNegativeTolerance(BigDecimal negativeTolerance) {
        this.negativeTolerance = negativeTolerance;
    }

    public Long getNumberRowsPerPiece() {
        return numberRowsPerPiece;
    }

    public void setNumberRowsPerPiece(Long numberRowsPerPiece) {
        this.numberRowsPerPiece = numberRowsPerPiece;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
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

    public Long getPercentQty() {
        return percentQty;
    }

    public void setPercentQty(Long percentQty) {
        this.percentQty = percentQty;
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

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public BigDecimal getPositiveTolerance() {
        return positiveTolerance;
    }

    public void setPositiveTolerance(BigDecimal positiveTolerance) {
        this.positiveTolerance = positiveTolerance;
    }

    public String getPreloadQtyType() {
        return preloadQtyType;
    }

    public void setPreloadQtyType(String preloadQtyType) {
        this.preloadQtyType = preloadQtyType;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getQuantityType() {
        return quantityType;
    }

    public void setQuantityType(String quantityType) {
        this.quantityType = quantityType;
    }

    public String getReferenceLocation() {
        return referenceLocation;
    }

    public void setReferenceLocation(String referenceLocation) {
        this.referenceLocation = referenceLocation;
    }

    public String getRework() {
        return rework;
    }

    public void setRework(String rework) {
        this.rework = rework;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getSourceInsp() {
        return sourceInsp;
    }

    public void setSourceInsp(String sourceInsp) {
        this.sourceInsp = sourceInsp;
    }

    public BigDecimal getSpecMax() {
        return specMax;
    }

    public void setSpecMax(BigDecimal specMax) {
        this.specMax = specMax;
    }

    public BigDecimal getSpecMin() {
        return specMin;
    }

    public void setSpecMin(BigDecimal specMin) {
        this.specMin = specMin;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public BigDecimal getTarget() {
        return target;
    }

    public void setTarget(BigDecimal target) {
        this.target = target;
    }

    public String getToleranceType() {
        return toleranceType;
    }

    public void setToleranceType(String toleranceType) {
        this.toleranceType = toleranceType;
    }

    public String getToolNumbersRequired() {
        return toolNumbersRequired;
    }

    public void setToolNumbersRequired(String toolNumbersRequired) {
        this.toolNumbersRequired = toolNumbersRequired;
    }

    public String getUnits2() {
        return units2;
    }

    public void setUnits2(String units2) {
        this.units2 = units2;
    }

    public String getPrvntIfPriorCritIncmp() {
        return prvntIfPriorCritIncmp;
    }

    public void setPrvntIfPriorCritIncmp(String prvntIfPriorCritIncmp) {
        this.prvntIfPriorCritIncmp = prvntIfPriorCritIncmp;
    }

    public String getRequireRevision() {
        return requireRevision;
    }

    public void setRequireRevision(String requireRevision) {
        this.requireRevision = requireRevision;
    }

    public String getInstructionText() {
        return instructionText;
    }

    public void setInstructionText(String instructionText) throws SQLException {
        this.instructionText = instructionText;
        this.instructionTextClob = stringToClob(instructionText);
    }

    @Override
    public String toString() {
        return "StgSpecificCriteria{" +
                "stgSpecificCriteriaId=" + stgSpecificCriteriaId +
                ", appliesToIp='" + appliesToIp + '\'' +
                ", appliesToRi='" + appliesToRi + '\'' +
                ", accountability='" + accountability + '\'' +
                ", allowAttributeSpecs='" + allowAttributeSpecs + '\'' +
                ", appliesToCertify='" + appliesToCertify + '\'' +
                ", aql=" + aql +
                ", bilateralTolerance=" + bilateralTolerance +
                ", classification='" + classification + '\'' +
                ", componentPartNumber='" + componentPartNumber + '\'' +
                ", critCode='" + critCode + '\'' +
                ", critDesc='" + critDesc + '\'' +
                ", dateExpires=" + dateExpires +
                ", defectLocation='" + defectLocation + '\'' +
                ", displayOrder=" + displayOrder +
                ", engineering='" + engineering + '\'' +
                ", firstarticle='" + firstarticle + '\'' +
                ", forceCompReplacementCount=" + forceCompReplacementCount +
                ", frequency=" + frequency +
                ", frequencyType='" + frequencyType + '\'' +
                ", inspectionLevel='" + inspectionLevel + '\'' +
                ", instructionTextClob=" + instructionTextClob +
                ", lotByLot='" + lotByLot + '\'' +
                ", manufacturer='" + manufacturer + '\'' +
                ", measurementReq='" + measurementReq + '\'' +
                ", measurementType='" + measurementType + '\'' +
                ", minimumDecimalPrecision=" + minimumDecimalPrecision +
                ", minimumNumberToolsRequired=" + minimumNumberToolsRequired +
                ", negativeTolerance=" + negativeTolerance +
                ", numberRowsPerPiece=" + numberRowsPerPiece +
                ", operationCode='" + operationCode + '\'' +
                ", partNumber='" + partNumber + '\'' +
                ", partRevision='" + partRevision + '\'' +
                ", percentQty=" + percentQty +
                ", periodicInsp='" + periodicInsp + '\'' +
                ", periodType='" + periodType + '\'' +
                ", planCode='" + planCode + '\'' +
                ", poLine=" + poLine +
                ", poNumber='" + poNumber + '\'' +
                ", positiveTolerance=" + positiveTolerance +
                ", preloadQtyType='" + preloadQtyType + '\'' +
                ", processCode='" + processCode + '\'' +
                ", quantity=" + quantity +
                ", quantityType='" + quantityType + '\'' +
                ", referenceLocation='" + referenceLocation + '\'' +
                ", rework='" + rework + '\'' +
                ", siteCode='" + siteCode + '\'' +
                ", skillLevel='" + skillLevel + '\'' +
                ", sourceInsp='" + sourceInsp + '\'' +
                ", specMax=" + specMax +
                ", specMin=" + specMin +
                ", stepOrder=" + stepOrder +
                ", supplier='" + supplier + '\'' +
                ", target=" + target +
                ", toleranceType='" + toleranceType + '\'' +
                ", toolNumbersRequired='" + toolNumbersRequired + '\'' +
                ", units2='" + units2 + '\'' +
                ", prvntIfPriorCritIncmp='" + prvntIfPriorCritIncmp + '\'' +
                ", requireRevision='" + requireRevision + '\'' +
                ", instructionText='" + instructionText + '\'' +
                '}';
    }
}
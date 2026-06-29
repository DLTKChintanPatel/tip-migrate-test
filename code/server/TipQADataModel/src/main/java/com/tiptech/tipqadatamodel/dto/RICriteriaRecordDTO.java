// LINT_TAG 2A462F0E5CE8B2032FC203CA88DFF7275750BA723ABBF7CD4861B7C66E681AFD
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

public class RICriteriaRecordDTO {

    //Following properties are taken from RI_RESULT table, need to verify if thats correct or not
    
    private String critCode;
    private String planCode;
    private String inspectionLevel;
    private BigDecimal aql;
    private BigDecimal sampleSize;
    private String defectLocation;
    private String skillLevel;
    private Date revisionDate;
    private Long critSn;
    private Long critRev;
    private long riResultPk;
    private String faiComplete;
    private String currentLevel;
    private BigDecimal passQty;
    private BigDecimal failQty;
    private String defectCode;
    private String critType;
    private String operationStatus;
    private String originatingBusinessUnit; // from criteria businessUnit
    private BigDecimal childNcsn; // label as Nc Number
    private BigDecimal rejectQty; // label: as "C"
    private Long resultMtsn;
    private String resultText;
    private long resultAttachmentGrp;
    private String loginId; // ri_result
    private String faiResultTrace;
    private long instAttachmentGrp;
    private String toolNumbersRequired;
    private Long minimumNumberToolsRequired;
    private String charDimensionProperties;
    private String intCritType;
    
    // misc tables
    private String componentPartDesc; // gItemMaster
    private String ncStatus; // from nonconform via childNcsn
    
    // fields added to list from ri_num_result
    private String serialNum;
    private String piece;
    private BigDecimal measure;
    private String measurementType;
    private String attribute;
    private String actionCode;
    private String findingCode;
    private long riNumResultPk;
    private String numCritType;
    private long numResultSn;
    
    // fields added to list from criteria
    private String critDesc;
    private String classification;
    private String measurementReq;
    private String componentPartNumber;
    private String referenceLocation;
    private String whoModified;
    private Long instMtsn;
    private long attachmentGrp;
    private long attachmentGrpTemplate;
    private long attachmentGrpViewable;
    private BigDecimal specMin;
    private BigDecimal target;
    private BigDecimal specMax;
    private String units2;
    private Long minDecimalPrecision;
    private String preloadQtyType;
    private Long numberRowsPerPiece;
    private String toleranceType;
    private Long spcCritSn;
    private String firstarticle;
    private String gdtPrimary;
    private String gdtDescription;
    private BigDecimal negativeTolerance;
    private BigDecimal bilateralTolerance;
    private BigDecimal positiveTolerance;
    private Long percentQty;

    //fields for validation 
    private boolean hasBeenOverridden;
    private String overrideComments;
    private Long overrideAttachmentGrp; 
    private String whoApprovedOverride;
    private String businessUnit;
    private String machineCapable;
    private String machineDataRetrievalMethod;
    private String machineDataDeviceId;
    private String machineDataTestName;

    private BigDecimal kCriterion;
    private BigDecimal fCriterion;
    private BigDecimal kQualityIndex;
    private BigDecimal fValue;
    private String critIs100PctRequired;

    private String accountability;

    private BigDecimal standardDeviation;
    private BigDecimal mean;

    public RICriteriaRecordDTO() {
    }

    public String getWhoApprovedOverride() {
        return whoApprovedOverride;
    }

    public void setWhoApprovedOverride(String whoApprovedOverride) {
        this.whoApprovedOverride = whoApprovedOverride;
    }

    public boolean isHasBeenOverridden() {
        return hasBeenOverridden;
    }

    public void setHasBeenOverridden(boolean hasBeenOverridden) {
        this.hasBeenOverridden = hasBeenOverridden;
    }

    public String getOverrideComments() {
        return overrideComments;
    }

    public void setOverrideComments(String overrideComments) {
        this.overrideComments = overrideComments;
    }

    public Long getOverrideAttachmentGrp() {
        return overrideAttachmentGrp;
    }

    public void setOverrideAttachmentGrp(Long overrideAttachmentGrp) {
        this.overrideAttachmentGrp = overrideAttachmentGrp;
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

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }

    public String getFaiComplete() {
        return faiComplete;
    }

    public void setFaiComplete(String faiComplete) {
        this.faiComplete = faiComplete;
    }

    public String getCurrentLevel() {
        return currentLevel;
    }

    public void setCurrentLevel(String currentLevel) {
        this.currentLevel = currentLevel;
    }

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }

    public BigDecimal getAql() {
        return aql;
    }

    public void setAql(BigDecimal aql) {
        this.aql = aql;
    }

    public BigDecimal getSampleSize() {
        return sampleSize;
    }

    public void setSampleSize(BigDecimal sampleSize) {
        this.sampleSize = sampleSize;
    }

    public BigDecimal getPassQty() {
        return passQty;
    }

    public void setPassQty(BigDecimal passQty) {
        this.passQty = passQty;
    }

    public BigDecimal getFailQty() {
        return failQty;
    }

    public void setFailQty(BigDecimal failQty) {
        this.failQty = failQty;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getClassification() {
        return classification;
    }

    public void setClassification(String classification) {
        this.classification = classification;
    }

    public String getMeasurementReq() {
        return measurementReq;
    }

    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getComponentPartNumber() {
        return componentPartNumber;
    }

    public void setComponentPartNumber(String componentPartNumber) {
        this.componentPartNumber = componentPartNumber;
    }

    public String getReferenceLocation() {
        return referenceLocation;
    }

    public void setReferenceLocation(String referenceLocation) {
        this.referenceLocation = referenceLocation;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getRevisionDate() {
        return revisionDate;
    }

    public void setRevisionDate(Date critDate) {
        this.revisionDate = critDate;
    }

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }

    public Long getCritRev() {
        return critRev;
    }

    public void setCritRev(Long critRev) {
        this.critRev = critRev;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getOriginatingBusinessUnit() {
        return originatingBusinessUnit;
    }

    public void setOriginatingBusinessUnit(String originatingBusinessUnit) {
        this.originatingBusinessUnit = originatingBusinessUnit;
    }

    public BigDecimal getChildNcsn() {
        return childNcsn;
    }

    public void setChildNcsn(BigDecimal childNcsn) {
        this.childNcsn = childNcsn;
    }

    public BigDecimal getRejectQty() {
        return rejectQty;
    }

    public void setRejectQty(BigDecimal rejectQty) {
        this.rejectQty = rejectQty;
    }

    public Long getResultMtsn() {
        return resultMtsn;
    }

    public void setResultMtsn(Long resultMtsn) {
        this.resultMtsn = resultMtsn;
    }

    public String getResultText() {
        return resultText;
    }

    public void setResultText(String resultText) {
        this.resultText = resultText;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getComponentPartDesc() {
        return componentPartDesc;
    }

    public void setComponentPartDesc(String componentPartDesc) {
        this.componentPartDesc = componentPartDesc;
    }

    public Long getInstMtsn() {
        return instMtsn;
    }

    public void setInstMtsn(Long instMtsn) {
        this.instMtsn = instMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getAttachmentGrpTemplate() {
        return attachmentGrpTemplate;
    }

    public void setAttachmentGrpTemplate(long attachmentGrpTemplate) {
        this.attachmentGrpTemplate = attachmentGrpTemplate;
    }

    public long getAttachmentGrpViewable() {
        return attachmentGrpViewable;
    }

    public void setAttachmentGrpViewable(long attachmentGrpViewable) {
        this.attachmentGrpViewable = attachmentGrpViewable;
    }

    public long getRiResultPk() {
        return riResultPk;
    }

    public void setRiResultPk(long riResultPk) {
        this.riResultPk = riResultPk;
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public String getPiece() {
        return piece;
    }

    public void setPiece(String piece) {
        this.piece = piece;
    }

    public BigDecimal getMeasure() {
        return measure;
    }

    public void setMeasure(BigDecimal measure) {
        this.measure = measure;
    }

    public BigDecimal getSpecMin() {
        return specMin;
    }

    public void setSpecMin(BigDecimal specMin) {
        this.specMin = specMin;
    }

    public BigDecimal getTarget() {
        return target;
    }

    public void setTarget(BigDecimal target) {
        this.target = target;
    }

    public BigDecimal getSpecMax() {
        return specMax;
    }

    public void setSpecMax(BigDecimal specMax) {
        this.specMax = specMax;
    }

    public String getUnits2() {
        return units2;
    }

    public void setUnits2(String units2) {
        this.units2 = units2;
    }

    public Long getMinDecimalPrecision() {
        return minDecimalPrecision;
    }

    public void setMinDecimalPrecision(Long minDecimalPrecision) {
        this.minDecimalPrecision = minDecimalPrecision;
    }

    public String getMeasurementType() {
        return measurementType;
    }

    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    public String getAttribute() {
        return attribute;
    }

    public void setAttribute(String attribute) {
        this.attribute = attribute;
    }

    public String getActionCode() {
        return actionCode;
    }

    public void setActionCode(String actionCode) {
        this.actionCode = actionCode;
    }

    public String getFindingCode() {
        return findingCode;
    }

    public void setFindingCode(String findingCode) {
        this.findingCode = findingCode;
    }

    public long getRiNumResultPk() {
        return riNumResultPk;
    }

    public void setRiNumResultPk(long riNumResultPk) {
        this.riNumResultPk = riNumResultPk;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNumCritType() {
        return numCritType;
    }

    public void setNumCritType(String numCritType) {
        this.numCritType = numCritType;
    }

    public long getNumResultSn() {
        return numResultSn;
    }

    public void setNumResultSn(long numResultSn) {
        this.numResultSn = numResultSn;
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

    public long getResultAttachmentGrp() {
        return resultAttachmentGrp;
    }

    public void setResultAttachmentGrp(long resultAttachmentGrp) {
        this.resultAttachmentGrp = resultAttachmentGrp;
    }

    public String getFaiResultTrace() {
        return faiResultTrace;
    }

    public void setFaiResultTrace(String faiResultTrace) {
        this.faiResultTrace = faiResultTrace;
    }

    public String getToleranceType() {
        return toleranceType;
    }

    public void setToleranceType(String toleranceType) {
        this.toleranceType = toleranceType;
    }

    public Long getSpcCritSn() {
        return spcCritSn;
    }

    public void setSpcCritSn(Long spcCritSn) {
        this.spcCritSn = spcCritSn;
    }

    public String getFirstarticle() {
        return firstarticle;
    }

    public void setFirstarticle(String firstarticle) {
        this.firstarticle = firstarticle;
    }
    
    

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getMachineDataDeviceId() {
        return machineDataDeviceId;
    }

    public void setMachineDataDeviceId(String machineDataDeviceId) {
        this.machineDataDeviceId = machineDataDeviceId;
    }
    
    @Override
    public String toString() {
        return "RICriteriaRecordDTO{" + "critCode=" + critCode + ", planCode=" + planCode + ", inspectionLevel=" + inspectionLevel + ", aql=" + aql + ", sampleSize=" + sampleSize + ", defectLocation=" + defectLocation + ", skillLevel=" + skillLevel + ", revisionDate=" + revisionDate + ", critSn=" + critSn + ", critRev=" + critRev + ", riResultPk=" + riResultPk + ", faiComplete=" + faiComplete + ", currentLevel=" + currentLevel + ", passQty=" + passQty + ", failQty=" + failQty + ", defectCode=" + defectCode + ", critType=" + critType + ", operationStatus=" + operationStatus + ", originatingBusinessUnit=" + originatingBusinessUnit + ", childNcsn=" + childNcsn + ", rejectQty=" + rejectQty + ", resultMtsn=" + resultMtsn + ", resultText=" + resultText + ", resultAttachmentGrp=" + resultAttachmentGrp + ", loginId=" + loginId + ", faiResultTrace=" + faiResultTrace + ", componentPartDesc=" + componentPartDesc + ", ncStatus=" + ncStatus + ", serialNum=" + serialNum + ", piece=" + piece + ", measure=" + measure + ", measurementType=" + measurementType + ", attribute=" + attribute + ", actionCode=" + actionCode + ", findingCode=" + findingCode + ", riNumResultPk=" + riNumResultPk + ", numCritType=" + numCritType + ", critDesc=" + critDesc + ", classification=" + classification + ", measurementReq=" + measurementReq + ", componentPartNumber=" + componentPartNumber + ", referenceLocation=" + referenceLocation + ", whoModified=" + whoModified + ", instMtsn=" + instMtsn + ", attachmentGrp=" + attachmentGrp + ", attachmentGrpTemplate=" + attachmentGrpTemplate + ", attachmentGrpViewable=" + attachmentGrpViewable + ", specMin=" + specMin + ", target=" + target + ", specMax=" + specMax + ", units2=" + units2 + ", minDecimalPrecision=" + minDecimalPrecision + ", preloadQtyType=" + preloadQtyType + ", numberRowsPerPiece=" + numberRowsPerPiece + ", toleranceType=" + toleranceType + ", spcCritSn=" + spcCritSn + ", hasBeenOverridden=" + hasBeenOverridden + ", overrideComments=" + overrideComments + ", overrideAttachmentGrp=" + overrideAttachmentGrp + ", whoApprovedOverride=" + whoApprovedOverride + '}';
    }


    public long getInstAttachmentGrp() {
        return instAttachmentGrp;
    }

    public void setInstAttachmentGrp(long instAttachmentGrp) {
        this.instAttachmentGrp = instAttachmentGrp;
    }

    public String getMachineDataTestName() {
        return machineDataTestName;
    }

    public void setMachineDataTestName(String machineDataTestName) {
        this.machineDataTestName = machineDataTestName;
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

    public String getCharDimensionProperties() {
        return charDimensionProperties;
    }

    public void setCharDimensionProperties(String charDimensionProperties) {
        this.charDimensionProperties = charDimensionProperties;
    }

    public String getIntCritType() {
        return intCritType;
    }

    public void setIntCritType(String intCritType) {
        this.intCritType = intCritType;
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

    public BigDecimal getkCriterion() {
        return kCriterion;
    }

    public void setkCriterion(BigDecimal kCriterion) {
        this.kCriterion = kCriterion;
    }

    public BigDecimal getfCriterion() {
        return fCriterion;
    }

    public void setfCriterion(BigDecimal fCriterion) {
        this.fCriterion = fCriterion;
    }

    public BigDecimal getkQualityIndex() {
        return kQualityIndex;
    }

    public void setkQualityIndex(BigDecimal kQualityIndex) {
        this.kQualityIndex = kQualityIndex;
    }

    public BigDecimal getfValue() {
        return fValue;
    }

    public void setfValue(BigDecimal fValue) {
        this.fValue = fValue;
    }

    public String getCritIs100PctRequired() {
        return critIs100PctRequired;
    }

    public void setCritIs100PctRequired(String critIs100PctRequired) {
        this.critIs100PctRequired = critIs100PctRequired;
    }

    public String getAccountability() {
        return accountability;
    }

    public void setAccountability(String accountability) {
        this.accountability = accountability;
    }

    public BigDecimal getStandardDeviation() {
        return standardDeviation;
    }

    public void setStandardDeviation(BigDecimal standardDeviation) {
        this.standardDeviation = standardDeviation;
    }

    public BigDecimal getMean() {
        return mean;
    }

    public void setMean(BigDecimal mean) {
        this.mean = mean;
    }

    public Long getPercentQty() {
        return percentQty;
    }

    public void setPercentQty(Long percentQty) {
        this.percentQty = percentQty;
    }

    private String crit3dPartName;

    public String getCrit3dPartName() {
        return crit3dPartName;
    }

    public void setCrit3dPartName(String crit3dPartName) {
        this.crit3dPartName = crit3dPartName;
    }
}

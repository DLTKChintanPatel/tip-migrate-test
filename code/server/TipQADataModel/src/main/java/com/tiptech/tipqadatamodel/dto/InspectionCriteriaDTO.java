// LINT_TAG 1880560F9E851EC38091E39E1E20257BEC98284EED9280E8150207F8B0A521EF
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.interfaces.TipQADataModelIF;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.lang.reflect.Field;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

public class InspectionCriteriaDTO implements TipQADataModelIF {
    private Long critSN;
    private String critCode;
    private String critType;
    private Long critRev;
    private String critDesc;
    private String blankCritDesc;
    private String businessUnit;
    private String originatingBusinessUnit;
    private Long revision;
    private String loginID;
    private String skillLevel;
    private BigDecimal sampleSize;
    private BigDecimal aql;
    private String planCode;
    private Long percentQty;
    private boolean measurementRequired;
    private String toleranceType;
    private String measurementType;
    private String preloadQtyType;
    private Long numberRowsPerPiece;
    private BigDecimal specMin;
    private BigDecimal specMax;
    private BigDecimal target;
    private BigDecimal measure;
    private String attribute;
    private Long numResultSn;
    private String serialNumber;
    private String piece;
    private BigDecimal passQty;
    private BigDecimal failQty;
    private String operationStatus;
    private String defectCode;
    private Long childNcsn;
    private String result;
    private Long resultMtsn;
    private String instructions;
    private Long instructionsMTSN;
    private Long blankInstructionsMTSN;
    private String blankInstructions;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date revisionDate;
    private Long critGroupOrder;
    private Long critCodeOrder;
    private Long attachmentGrp;
    private String periodType;
    private String internalCritType;
    private Long resultAttachmentGrp;
    private Long attachmentGrpViewable;
    private String whoModified;
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @JsonSerialize(using = UTCDateSerializer.class)
    private Date dateModified;
    private String prvntIfPriorCritIncmp;
    private Long rowOrder;
    private long pk;
    private long attachmentGrpTemplate;
    private String toolNumbersRequired;
    private Long minimumNumberToolsRequired;
    private Long minimumDecimalPrecision;
    private String faiComplete;
    private String defectLocation;
    private String classification;
    private byte[] attachment;
    private String firstarticle;
    private Long spcCritSn;
    private String inspectionLevel;
    private long ipNumResultPk;
    private String machineCapable;
    private String machineDataRetrievalMethod;
    private String machineDataDeviceId;
    private BigDecimal rejectQty;
    private String causeCode;
    private String referenceLocation;
    private Date dateCapture;
    private String dataCollection;
    private String validateAlphanumVal;
    private String alphaNumericTarget;
    private String configurationReportable;
    private String machineDataTestName;
    private String processCode;
    private String faiResultTrace;
    private String charDimProperties;
    private String gdtPrimary;
    private String gdtDescription;
    private BigDecimal negativeTolerance;
    private BigDecimal bilateralTolerance;
    private BigDecimal positiveTolerance;
    private String units2;
    private BigDecimal kCriterion;
    private BigDecimal fCriterion;
    private BigDecimal kQualityIndex;
    private BigDecimal fValue;
    private String critIs100PctRequired;
    private String actionCode;
    private String findingCode;
    private String accountability;
    private String ncStatus;
    private String ncNumber;
    private BigDecimal mean;
    
    //field for Lot Certification Letters Report
    private BigDecimal minMeasure;
    private BigDecimal maxMeasure;
    private BigDecimal avgMeasure;
    private BigDecimal stddev;

    @JsonIgnore
    private List<MemoTextForReportDTO> blankInstructionsContent;
    @JsonIgnore
    private List<MemoTextForReportDTO> instructionsContent;
    @JsonIgnore
    private List<MemoTextForReportDTO> resultContent;

    public long getIpNumResultPk() {
        return ipNumResultPk;
    }

    public void setIpNumResultPk(long ipNumResultPk) {
        this.ipNumResultPk = ipNumResultPk;
    }

    public InspectionCriteriaDTO() {
    }

    public byte[] getAttachment() {
        return attachment;
    }

    public void setAttachment(byte[] attachment) {
        this.attachment = attachment;
    }

    public String getClassification() {
        return classification;
    }

    public void setClassification(String classification) {
        this.classification = classification;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getFaiComplete() {
        return faiComplete;
    }

    public void setFaiComplete(String faiComplete) {
        this.faiComplete = faiComplete;
    }

    public Long getCritSN() {
        return critSN == null ? 0 : critSN;
    }

    public void setCritSN(Long critSN) {
        this.critSN = critSN;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public Long getCritRev() {
        return critRev == null ? -1 : critRev;
    }

    public void setCritRev(Long critRev) {
        this.critRev = critRev;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public String getBlankCritDesc() {
        return blankCritDesc;
    }

    public void setBlankCritDesc(String blankCritDesc) {
        this.blankCritDesc = blankCritDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOriginatingBusinessUnit() {
        return originatingBusinessUnit;
    }

    public void setOriginatingBusinessUnit(String originatingBusinessUnit) {
        this.originatingBusinessUnit = originatingBusinessUnit;
    }

    public Long getRevision() {
        return revision == null ? -1 : revision;
    }

    public void setRevision(Long revision) {
        this.revision = revision;
    }

    public String getLoginID() {
        return loginID;
    }

    public void setLoginID(String loginID) {
        this.loginID = loginID;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public BigDecimal getSampleSize() {
        return sampleSize;
    }

    public void setSampleSize(BigDecimal sampleSize) {
        this.sampleSize = sampleSize;
    }

    public boolean isMeasurementRequired() {
        return measurementRequired;
    }

    public void setMeasurementRequired(boolean measurementRequired) {
        this.measurementRequired = measurementRequired;
    }

    public String getToleranceType() {
        return toleranceType;
    }

    public void setToleranceType(String toleranceType) {
        this.toleranceType = toleranceType;
    }

    public String getMeasurementType() {
        return measurementType;
    }

    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    public String getPreloadQtyType() {
        return preloadQtyType;
    }

    public void setPreloadQtyType(String preloadQtyType) {
        this.preloadQtyType = preloadQtyType;
    }

    public Long getNumberRowsPerPiece() {
        return numberRowsPerPiece == null ? -1 : numberRowsPerPiece;
    }

    public void setNumberRowsPerPiece(Long numberRowsPerPiece) {
        this.numberRowsPerPiece = numberRowsPerPiece;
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

    public BigDecimal getMeasure() {
        return measure;
    }

    public void setMeasure(BigDecimal measure) {
        this.measure = measure;
    }

    public String getAttribute() {
        return attribute;
    }

    public void setAttribute(String attribute) {
        this.attribute = attribute;
    }

    public Long getNumResultSn() {
        return numResultSn == null ? -1 : numResultSn;
    }

    public void setNumResultSn(Long numResultSn) {
        this.numResultSn = numResultSn;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getPiece() {
        return piece;
    }

    public void setPiece(String piece) {
        this.piece = piece;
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

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public Long getChildNcsn() {
        return childNcsn;
    }

    public void setChildNcsn(Long childNcsn) {
        this.childNcsn = childNcsn;
    }

    public String getResult() {
        return result;
    }

    public void setResult(String result) {
        this.result = result;
    }

    public Long getResultMtsn() {
        return resultMtsn == null ? 0 : resultMtsn;
    }

    public void setResultMtsn(Long resultMtsn) {
        this.resultMtsn = resultMtsn;
    }

    public String getInstructions() {
        return instructions;
    }

    public void setInstructions(String instructions) {
        this.instructions = instructions;
    }

    public Long getInstructionsMTSN() {
        return instructionsMTSN == null ? 0 : instructionsMTSN;
    }

    public void setInstructionsMTSN(Long instructionsMTSN) {
        this.instructionsMTSN = instructionsMTSN;
    }

    public Long getBlankInstructionsMTSN() {
        return blankInstructionsMTSN == null ? 0 : blankInstructionsMTSN;
    }

    public void setBlankInstructionsMTSN(Long blankInstructionsMTSN) {
        this.blankInstructionsMTSN = blankInstructionsMTSN;
    }

    public String getBlankInstructions() {
        return blankInstructions;
    }

    public void setBlankInstructions(String blankInstructions) {
        this.blankInstructions = blankInstructions;
    }

    public Date getRevisionDate() {
        return revisionDate;
    }

    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
    }

    public Long getCritGroupOrder() {
        return critGroupOrder == null ? 0 : critGroupOrder;
    }

    public void setCritGroupOrder(Long critGroupOrder) {
        this.critGroupOrder = critGroupOrder;
    }

    public Long getCritCodeOrder() {
        return critCodeOrder == null ? 0 : critCodeOrder;
    }

    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp == null ? -1 : attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getPeriodType() {
        return periodType;
    }

    public void setPeriodType(String periodType) {
        this.periodType = periodType;
    }

    public String getInternalCritType() {
        return internalCritType;
    }

    public void setInternalCritType(String internalCritType) {
        this.internalCritType = internalCritType;
    }

    public Long getResultAttachmentGrp() {
        return resultAttachmentGrp == null ? -1 : resultAttachmentGrp;
    }

    public void setResultAttachmentGrp(Long resultAttachmentGrp) {
        this.resultAttachmentGrp = resultAttachmentGrp;
    }

    public Long getAttachmentGrpViewable() {
        return attachmentGrpViewable == null ? -1 : attachmentGrpViewable;
    }

    public void setAttachmentGrpViewable(Long attachmentGrpViewable) {
        this.attachmentGrpViewable = attachmentGrpViewable;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public Long getRowOrder() {
        return rowOrder == null ? 1 : rowOrder;
    }

    public void setRowOrder(Long rowOrder) {
        this.rowOrder = rowOrder;
    }

    public long getPk() {
        return pk;
    }

    public void setPk(long pk) {
        this.pk = pk;
    }

    public BigDecimal getAql() {
        return aql;
    }

    public void setAql(BigDecimal aql) {
        this.aql = aql;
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

    public String getPrvntIfPriorCritIncmp() {
        return prvntIfPriorCritIncmp;
    }

    public void setPrvntIfPriorCritIncmp(String prvntIfPriorCritIncmp) {
        this.prvntIfPriorCritIncmp = prvntIfPriorCritIncmp;
    }

    public long getAttachmentGrpTemplate() {
        return attachmentGrpTemplate;
    }

    public void setAttachmentGrpTemplate(long attachmentGrpTemplate) {
        this.attachmentGrpTemplate = attachmentGrpTemplate;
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

    public Long getMinimumDecimalPrecision() {
        return this.minimumDecimalPrecision;
    }

    public void setMinimumDecimalPrecision(Long minimumDecimalPrecision) {
        this.minimumDecimalPrecision = minimumDecimalPrecision;
    }

    public String getFirstarticle() {
        return firstarticle;
    }

    public void setFirstarticle(String firstarticle) {
        this.firstarticle = firstarticle;
    }

    public Long getSpcCritSn() {
        return spcCritSn;
    }

    public void setSpcCritSn(Long spcCritSn) {
        this.spcCritSn = spcCritSn;
    }

    public String getInspectionLevel() {
        return inspectionLevel;
    }

    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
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

    public BigDecimal getRejectQty() {
        return rejectQty;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setRejectQty(BigDecimal rejectQty) {
        this.rejectQty = rejectQty;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getReferenceLocation() {
        return referenceLocation;
    }

    public void setReferenceLocation(String referenceLocation) {
        this.referenceLocation = referenceLocation;
    }

    public Date getDateCapture() {
        return dateCapture;
    }

    public void setDateCapture(Date dateCapture) {
        this.dateCapture = dateCapture;
    }

    public String getDataCollection() {
        return dataCollection;
    }

    public void setDataCollection(String dataCollection) {
        this.dataCollection = dataCollection;
    }

    public String getValidateAlphanumVal() {
        return validateAlphanumVal;
    }

    public void setValidateAlphanumVal(String validateAlphanumVal) {
        this.validateAlphanumVal = validateAlphanumVal;
    }

    public String getAlphaNumericTarget() {
        return alphaNumericTarget;
    }

    public void setAlphaNumericTarget(String alphaNumericTarget) {
        this.alphaNumericTarget = alphaNumericTarget;
    }

    public String getConfigurationReportable() {
        return configurationReportable;
    }

    public void setConfigurationReportable(String configurationReportable) {
        this.configurationReportable = configurationReportable;
    }

    public String getMachineDataTestName() {
        return machineDataTestName;
    }

    public void setMachineDataTestName(String machineDataTestName) {
        this.machineDataTestName = machineDataTestName;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getFaiResultTrace() {
        return faiResultTrace;
    }

    public void setFaiResultTrace(String faiResultTrace) {
        this.faiResultTrace = faiResultTrace;
    }

    public String getCharDimProperties() {
        return charDimProperties;
    }

    public void setCharDimProperties(String charDimProperties) {
        this.charDimProperties = charDimProperties;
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

    public String getUnits2() {
        return units2;
    }

    public void setUnits2(String units2) {
        this.units2 = units2;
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

    public String getAccountability() {
        return accountability;
    }

    public void setAccountability(String accountability) {
        this.accountability = accountability;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public BigDecimal getMinMeasure() {
        return minMeasure;
    }

    public void setMinMeasure(BigDecimal minMeasure) {
        this.minMeasure = minMeasure;
    }

    public BigDecimal getMaxMeasure() {
        return maxMeasure;
    }

    public void setMaxMeasure(BigDecimal maxMeasure) {
        this.maxMeasure = maxMeasure;
    }

    public BigDecimal getAvgMeasure() {
        return avgMeasure;
    }

    public void setAvgMeasure(BigDecimal avgMeasure) {
        this.avgMeasure = avgMeasure;
    }

    public BigDecimal getStddev() {
        return stddev;
    }

    public void setStddev(BigDecimal stddev) {
        this.stddev = stddev;
    }

    public BigDecimal getMean() {
        return mean;
    }

    public void setMean(BigDecimal mean) {
        this.mean = mean;
    }

    public List<MemoTextForReportDTO> getBlankInstructionsContent() {
        return blankInstructionsContent;
    }

    public void setBlankInstructionsContent(List<MemoTextForReportDTO> blankInstructionsContent) {
        this.blankInstructionsContent = blankInstructionsContent;
    }

    public List<MemoTextForReportDTO> getInstructionsContent() {
        return instructionsContent;
    }

    public void setInstructionsContent(List<MemoTextForReportDTO> instructionsContent) {
        this.instructionsContent = instructionsContent;
    }

    public List<MemoTextForReportDTO> getResultContent() {
        return resultContent;
    }

    public void setResultContent(List<MemoTextForReportDTO> resultContent) {
        this.resultContent = resultContent;
    }

    @Override
    public String toString() {
        StringBuilder strBuilder = new StringBuilder(100);
        strBuilder.append(this.getClass().getCanonicalName());
        strBuilder.append(" STARTS \n");
        strBuilder.append(super.toString());
        for(Field field : this.getClass().getDeclaredFields()) {
            try {
                field.setAccessible(true);
                strBuilder.append(field.getName());
                strBuilder.append(" : ");
                if(!isNull(field.get(this))) {
                    strBuilder.append(field.get(this).toString());
                } else {
                    strBuilder.append("null");
                }
                strBuilder.append("\n");
            } catch (IllegalArgumentException | IllegalAccessException e) {
                //do nothing since this method is only for logging
            }
        }
        strBuilder.append(this.getClass().getCanonicalName());
        strBuilder.append(" ENDS \n");
        return strBuilder.toString();
    }
}

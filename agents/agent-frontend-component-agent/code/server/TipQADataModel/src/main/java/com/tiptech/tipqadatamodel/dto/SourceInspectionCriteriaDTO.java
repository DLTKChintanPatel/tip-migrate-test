/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class SourceInspectionCriteriaDTO {
    
    private long riCommCritPk;
    private String critCode;
    private Long critRev;
    private String critDesc;
    private BigDecimal aql;
    private String measurementReq;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date critDate;
    private String whoModified;
    private BigDecimal specMin;
    private BigDecimal specMax;
    private BigDecimal target;
    private String planCode;
    private String units2;
    private String firstarticle;
    private String lotByLot;
    private String classification;
    private String inspectionLevel;
    private String periodicInsp;
    private Long percentQty;
    private String skillLevel;
    private Long instMtsn;
    private String engineering;
    private String appliesToCertify;
    private Long critSn;
    private String critType;
    private String originatingBusinessUnit;
    private boolean measurementRequired;
    private Long critGroupOrder;
    private Long critCodeOrder;
    private BigDecimal passQty;
    private BigDecimal failQty;
    private Long revision;
    private String internalCritType;
    private Long instructionsMTSN;
    private Long resultMtsn;
    private Long resultAttachmentGrp;
    private String sourceInsp;
    private Long spcCritSn;
    private long attachmentGrp;
    private String businessUnit;
    private String approvedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateApproved;
    private String critStatus;
    private String accountability;
    private String referenceLocation;
    private long attachmentGrpTemplate;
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
    private String allowAttributeSpecs;
    private String defectLocation;

    private long riCriteriaPk;
    private String partNumber;
    private String partRevision;
    private String supplier;
    private String manufacturer;
    private String poNumber;
    private Long poLine;
    private Long sampleSize;
    private Long displayOrder;
    private String RStatus;
    private String periodType;
    private String frequencyType;
    private Long frequency;
    private String quantityType;
    private BigDecimal quantity;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateExpires;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateNextLoad;
    private BigDecimal quantityCount;
    private String componentPartNumber;
    private String hostMrpType;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date hostLastImportDate;
    private String siteCode;
    private String customerNumber;
    private String hostOrganization;
    
    private Long specGrpOrd;
    private Long pgrpGrpOrd;
    private Long commGrpOrd;
    private Long clauseGrpOrd;
    private String dfltCritStatus;
    private String result;
    private long pk;
    private String loginID;
    private Long blankInstructionsMTSN;
    private String blankInstructions;
    private String blankCritDesc;
    private Long minDecimalPrecision;
    private String serialNumber;
    private Long rowOrder;
    private BigDecimal measure;
    private String attribute;
    private String piece;
    private Long numResultSn;
    private String operationStatus;
    private String defectCode;
    private String instructions;
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @JsonSerialize(using=JsonDateSerializer.class)
    private Date dateModified;
    private Long minimumDecimalPrecision;
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @JsonSerialize(using=JsonDateSerializer.class)
    private Date revisionDate;
    private Long childNcsn;

    
    public Date getRevisionDate() {
        return revisionDate;
    }

    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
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

    public String getInstructions() {
        return instructions;
    }

    public void setInstructions(String instructions) {
        this.instructions = instructions;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
    
    public Long getMinimumDecimalPrecision() {
        return minimumDecimalPrecision;
    }

    public void setMinimumDecimalPrecision(Long minimumDecimalPrecision) {
        this.minimumDecimalPrecision = minimumDecimalPrecision;
    }
    
    
    
    public Long getNumResultSn() {
        return numResultSn;
    }

    public void setNumResultSn(Long numResultSn) {
        this.numResultSn = numResultSn;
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

    public String getPiece() {
        return piece;
    }

    public void setPiece(String piece) {
        this.piece = piece;
    }
    
    

    public String getBlankInstructions() {
        return blankInstructions;
    }

    public void setBlankInstructions(String blankInstructions) {
        this.blankInstructions = blankInstructions;
    }
    
    public Long getMinDecimalPrecision() {
        return minDecimalPrecision;
    }

    public void setMinDecimalPrecision(Long minDecimalPrecision) {
        this.minDecimalPrecision = minDecimalPrecision;
    }
    
    public Long getRowOrder() {
        return rowOrder;
    }

    public void setRowOrder(Long rowOrder) {
        this.rowOrder = rowOrder;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }
    
    public String getBlankCritDesc() {
        return blankCritDesc;
    }

    public void setBlankCritDesc(String blankCritDesc) {
        this.blankCritDesc = blankCritDesc;
    }
    
    public Long getBlankInstructionsMTSN() {
        return blankInstructionsMTSN;
    }

    public void setBlankInstructionsMTSN(Long blankInstructionsMTSN) {
        this.blankInstructionsMTSN = blankInstructionsMTSN;
    }
 
    public long getPk() {
        return pk;
    }

    public void setPk(long pk) {
        this.pk = pk;
    }

    public String getLoginID() {
        return loginID;
    }

    public void setLoginID(String loginID) {
        this.loginID = loginID;
    }
    
    public String getResult() {
        return result;
    }

    public void setResult(String result) {
        this.result = result;
    }
    
    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public String getOriginatingBusinessUnit() {
        return originatingBusinessUnit;
    }

    public void setOriginatingBusinessUnit(String originatingBusinessUnit) {
        this.originatingBusinessUnit = originatingBusinessUnit;
    }

    public boolean isMeasurementRequired() {
        return measurementRequired;
    }

    public void setMeasurementRequired(boolean measurementRequired) {
        this.measurementRequired = measurementRequired;
    }

    public Long getCritGroupOrder() {
        return critGroupOrder;
    }

    public void setCritGroupOrder(Long critGroupOrder) {
        this.critGroupOrder = critGroupOrder;
    }

    public Long getCritCodeOrder() {
        return critCodeOrder;
    }

    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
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
    
    public Long getRevision() {
        return revision;
    }

    public void setRevision(Long revision) {
        this.revision = revision;
    }

    public String getInternalCritType() {
        return internalCritType;
    }

    public void setInternalCritType(String internalCritType) {
        this.internalCritType = internalCritType;
    }

    public Long getInstructionsMTSN() {
        return instructionsMTSN;
    }

    public void setInstructionsMTSN(Long instructionsMTSN) {
        this.instructionsMTSN = instructionsMTSN;
    }

    public Long getResultMtsn() {
        return resultMtsn;
    }

    public void setResultMtsn(Long resultMtsn) {
        this.resultMtsn = resultMtsn;
    }

    public Long getResultAttachmentGrp() {
        return resultAttachmentGrp;
    }

    public void setResultAttachmentGrp(Long resultAttachmentGrp) {
        this.resultAttachmentGrp = resultAttachmentGrp;
    }
    
    
    
    public String getDfltCritStatus() {
        return dfltCritStatus;
    }

    public void setDfltCritStatus(String dfltCritStatus) {
        this.dfltCritStatus = dfltCritStatus;
    }

    public Long getSpecGrpOrd() {
        return specGrpOrd;
    }

    public void setSpecGrpOrd(Long specGrpOrd) {
        this.specGrpOrd = specGrpOrd;
    }

    public Long getPgrpGrpOrd() {
        return pgrpGrpOrd;
    }

    public void setPgrpGrpOrd(Long pgrpGrpOrd) {
        this.pgrpGrpOrd = pgrpGrpOrd;
    }

    public Long getCommGrpOrd() {
        return commGrpOrd;
    }

    public void setCommGrpOrd(Long commGrpOrd) {
        this.commGrpOrd = commGrpOrd;
    }

    public Long getClauseGrpOrd() {
        return clauseGrpOrd;
    }

    public void setClauseGrpOrd(Long clauseGrpOrd) {
        this.clauseGrpOrd = clauseGrpOrd;
    }
    
    
    public long getRiCommCritPk() {
        return riCommCritPk;
    }

    public void setRiCommCritPk(long riCommCritPk) {
        this.riCommCritPk = riCommCritPk;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public Long getCritRev() {
        return critRev;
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

    public BigDecimal getAql() {
        return aql;
    }

    public void setAql(BigDecimal aql) {
        this.aql = aql;
    }

    public String getMeasurementReq() {
        return measurementReq;
    }

    public void setMeasurementReq(String measurementReq) {
        this.measurementReq = measurementReq;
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

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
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

    public String getLotByLot() {
        return lotByLot;
    }

    public void setLotByLot(String lotByLot) {
        this.lotByLot = lotByLot;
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

    public String getPeriodicInsp() {
        return periodicInsp;
    }

    public void setPeriodicInsp(String periodicInsp) {
        this.periodicInsp = periodicInsp;
    }

    public Long getPercentQty() {
        return percentQty;
    }

    public void setPercentQty(Long percentQty) {
        this.percentQty = percentQty;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public Long getInstMtsn() {
        return instMtsn;
    }

    public void setInstMtsn(Long instMtsn) {
        this.instMtsn = instMtsn;
    }

    public String getEngineering() {
        return engineering;
    }

    public void setEngineering(String engineering) {
        this.engineering = engineering;
    }

    public String getAppliesToCertify() {
        return appliesToCertify;
    }

    public void setAppliesToCertify(String appliesToCertify) {
        this.appliesToCertify = appliesToCertify;
    }

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }

    public String getSourceInsp() {
        return sourceInsp;
    }

    public void setSourceInsp(String sourceInsp) {
        this.sourceInsp = sourceInsp;
    }

    public Long getSpcCritSn() {
        return spcCritSn;
    }

    public void setSpcCritSn(Long spcCritSn) {
        this.spcCritSn = spcCritSn;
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

    public String getCritStatus() {
        return critStatus;
    }

    public void setCritStatus(String critStatus) {
        this.critStatus = critStatus;
    }

    public String getAccountability() {
        return accountability;
    }

    public void setAccountability(String accountability) {
        this.accountability = accountability;
    }

    public String getReferenceLocation() {
        return referenceLocation;
    }

    public void setReferenceLocation(String referenceLocation) {
        this.referenceLocation = referenceLocation;
    }

    public long getAttachmentGrpTemplate() {
        return attachmentGrpTemplate;
    }

    public void setAttachmentGrpTemplate(long attachmentGrpTemplate) {
        this.attachmentGrpTemplate = attachmentGrpTemplate;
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

    public String getAllowAttributeSpecs() {
        return allowAttributeSpecs;
    }

    public void setAllowAttributeSpecs(String allowAttributeSpecs) {
        this.allowAttributeSpecs = allowAttributeSpecs;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public long getRiCriteriaPk() {
        return riCriteriaPk;
    }

    public void setRiCriteriaPk(long riCriteriaPk) {
        this.riCriteriaPk = riCriteriaPk;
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

    public Long getSampleSize() {
        return sampleSize;
    }

    public void setSampleSize(Long sampleSize) {
        this.sampleSize = sampleSize;
    }

    public Long getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Long displayOrder) {
        this.displayOrder = displayOrder;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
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

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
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

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public Long getChildNcsn() {
        return childNcsn;
    }

    public void setChildNcsn(Long childNcsn) {
        this.childNcsn = childNcsn;
    }

}

// LINT_TAG 887E74ADA3416264DD6EEF55477E7E2838D261FC8A3D85C5C00E1A0051C3AC0D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.tiptech.tipqadatamodel.util.StringHelper;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.math.BigDecimal;
import java.sql.Clob;
import java.util.Date;

/**
 *
 * @author mob
 */
public class ReceiverResult extends DomainBase {
     
    private String critCode;
     private Long critRev;
     private BigDecimal passQty;
     private BigDecimal failQty;
     private String gageSn;
     private String loginId;
     private String measurements;
     private String skillLevel;
     private String operationStatus;
     private Long resultMtsn;
     private Long critSn;
     private Date revisionDate;
     private String critType;
     private Long critCodeOrder;
     private Long critGroupOrder;
     private BigDecimal aql;
     private String planCode;
     private String inspectionLevel;
     private BigDecimal sampleSize;
     private BigDecimal rejectQty;
     private Long percentQty;
     private String businessUnit;
     private long revision;
     private String isTextRevised;
     private String originatingBusinessUnit;
     private String defectCode;
     private Long childNcsn;
     private BigDecimal cp;
     private BigDecimal cpk;
     private BigDecimal mean;
     private BigDecimal stddev;
     private String faiResultTrace;
     private String intCritType;
     private String faiComplete;
     private long resultAttachmentGrp;
     private String blankCritDesc;
     private String blankClassification;
     private Long blankInstMtsn;
     private String defectLocation;
     private long instAttachmentGrp;
     private String sampDiscontinue;
     private BigDecimal kCriterion;
     private String critIs100PctRequired;
     private String currentLevel;
     private BigDecimal fValue;
     private BigDecimal kQualityIndex;
     private BigDecimal fCriterion;
     private long riResultPk;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "CHAR_DIMENSION_PROPERTIES", columnDefinition = "CLOB", nullable = true)
    private Clob charDimensionPropertiesClob;
    private String charDimensionProperties;

    public ReceiverResult() {
        super();
    }
   
    public String getCritCode() {
        return this.critCode;
    }
    
    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }
    public Long getCritRev() {
        return this.critRev;
    }
    
    public void setCritRev(Long critRev) {
        this.critRev = critRev;
    }
    public BigDecimal getPassQty() {
        return this.passQty;
    }
    
    public void setPassQty(BigDecimal passQty) {
        this.passQty = passQty;
    }
    public BigDecimal getFailQty() {
        return this.failQty;
    }
    
    public void setFailQty(BigDecimal failQty) {
        this.failQty = failQty;
    }
    public String getGageSn() {
        return this.gageSn;
    }
    
    public void setGageSn(String gageSn) {
        this.gageSn = gageSn;
    }
    public String getLoginId() {
        return this.loginId;
    }
    
    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    public String getMeasurements() {
        return this.measurements;
    }
    
    public void setMeasurements(String measurements) {
        this.measurements = measurements;
    }
    public String getSkillLevel() {
        return this.skillLevel;
    }
    
    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }
    public String getOperationStatus() {
        return this.operationStatus;
    }
    
    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }
    public Long getResultMtsn() {
        return this.resultMtsn;
    }
    
    public void setResultMtsn(Long resultMtsn) {
        this.resultMtsn = resultMtsn;
    }
    public Long getCritSn() {
        return this.critSn;
    }
    
    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }
    public Date getRevisionDate() {
        return this.revisionDate;
    }
    
    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
    }
    public String getCritType() {
        return this.critType;
    }
    
    public void setCritType(String critType) {
        this.critType = critType;
    }
    public Long getCritCodeOrder() {
        return this.critCodeOrder;
    }
    
    public void setCritCodeOrder(Long critCodeOrder) {
        this.critCodeOrder = critCodeOrder;
    }
    public Long getCritGroupOrder() {
        return this.critGroupOrder;
    }
    
    public void setCritGroupOrder(Long critGroupOrder) {
        this.critGroupOrder = critGroupOrder;
    }
    public BigDecimal getAql() {
        return this.aql;
    }
    
    public void setAql(BigDecimal aql) {
        this.aql = aql;
    }
    public String getPlanCode() {
        return this.planCode;
    }
    
    public void setPlanCode(String planCode) {
        this.planCode = planCode;
    }
    public String getInspectionLevel() {
        return this.inspectionLevel;
    }
    
    public void setInspectionLevel(String inspectionLevel) {
        this.inspectionLevel = inspectionLevel;
    }
    public BigDecimal getSampleSize() {
        return this.sampleSize;
    }
    
    public void setSampleSize(BigDecimal sampleSize) {
        this.sampleSize = sampleSize;
    }
    public BigDecimal getRejectQty() {
        return this.rejectQty;
    }
    
    public void setRejectQty(BigDecimal rejectQty) {
        this.rejectQty = rejectQty;
    }
    public Long getPercentQty() {
        return this.percentQty;
    }
    
    public void setPercentQty(Long percentQty) {
        this.percentQty = percentQty;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public long getRevision() {
        return this.revision;
    }
    
    public void setRevision(long revision) {
        this.revision = revision;
    }
    public String getIsTextRevised() {
        return this.isTextRevised;
    }
    
    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }
    public String getOriginatingBusinessUnit() {
        return this.originatingBusinessUnit;
    }
    
    public void setOriginatingBusinessUnit(String originatingBusinessUnit) {
        this.originatingBusinessUnit = originatingBusinessUnit;
    }
    public String getDefectCode() {
        return this.defectCode;
    }
    
    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }
    public Long getChildNcsn() {
        return this.childNcsn;
    }
    
    public void setChildNcsn(Long childNcsn) {
        this.childNcsn = childNcsn;
    }
    public BigDecimal getCp() {
        return this.cp;
    }
    
    public void setCp(BigDecimal cp) {
        this.cp = cp;
    }
    public BigDecimal getCpk() {
        return this.cpk;
    }
    
    public void setCpk(BigDecimal cpk) {
        this.cpk = cpk;
    }
    public BigDecimal getMean() {
        return this.mean;
    }
    
    public void setMean(BigDecimal mean) {
        this.mean = mean;
    }
    public BigDecimal getStddev() {
        return this.stddev;
    }
    
    public void setStddev(BigDecimal stddev) {
        this.stddev = stddev;
    }
    public String getFaiResultTrace() {
        return this.faiResultTrace;
    }
    
    public void setFaiResultTrace(String faiResultTrace) {
        this.faiResultTrace = faiResultTrace;
    }
    public String getIntCritType() {
        return this.intCritType;
    }
    
    public void setIntCritType(String intCritType) {
        this.intCritType = intCritType;
    }
    public String getFaiComplete() {
        return this.faiComplete;
    }
    
    public void setFaiComplete(String faiComplete) {
        this.faiComplete = faiComplete;
    }
    public long getResultAttachmentGrp() {
        return this.resultAttachmentGrp;
    }
    
    public void setResultAttachmentGrp(long resultAttachmentGrp) {
        this.resultAttachmentGrp = resultAttachmentGrp;
    }
    public String getBlankCritDesc() {
        return this.blankCritDesc;
    }
    
    public void setBlankCritDesc(String blankCritDesc) {
        this.blankCritDesc = blankCritDesc;
    }
    public String getBlankClassification() {
        return this.blankClassification;
    }
    
    public void setBlankClassification(String blankClassification) {
        this.blankClassification = blankClassification;
    }
    public Long getBlankInstMtsn() {
        return this.blankInstMtsn;
    }
    
    public void setBlankInstMtsn(Long blankInstMtsn) {
        this.blankInstMtsn = blankInstMtsn;
    }
    public String getDefectLocation() {
        return this.defectLocation;
    }
    
    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }
    public long getInstAttachmentGrp() {
        return this.instAttachmentGrp;
    }
    
    public void setInstAttachmentGrp(long instAttachmentGrp) {
        this.instAttachmentGrp = instAttachmentGrp;
    }

    public String getSampDiscontinue() {
        return sampDiscontinue;
    }

    public void setSampDiscontinue(String sampDiscontinue) {
        this.sampDiscontinue = sampDiscontinue;
    }

    public BigDecimal getkCriterion() {
        return kCriterion;
    }

    public void setkCriterion(BigDecimal kCriterion) {
        this.kCriterion = kCriterion;
    }

    public String getCritIs100PctRequired() {
        return critIs100PctRequired;
    }

    public void setCritIs100PctRequired(String critIs100PctRequired) {
        this.critIs100PctRequired = critIs100PctRequired;
    }

    public String getCurrentLevel() {
        return currentLevel;
    }

    public void setCurrentLevel(String currentLevel) {
        this.currentLevel = currentLevel;
    }

    public BigDecimal getfValue() {
        return fValue;
    }

    public void setfValue(BigDecimal fValue) {
        this.fValue = fValue;
    }

    public BigDecimal getkQualityIndex() {
        return kQualityIndex;
    }

    public void setkQualityIndex(BigDecimal kQualityIndex) {
        this.kQualityIndex = kQualityIndex;
    }

    public BigDecimal getfCriterion() {
        return fCriterion;
    }

    public void setfCriterion(BigDecimal fCriterion) {
        this.fCriterion = fCriterion;
    }

    public long getRiResultPk() {
        return riResultPk;
    }

    public void setRiResultPk(long riResultPk) {
        this.riResultPk = riResultPk;
    }

    public Clob getCharDimensionPropertiesClob() {
        return charDimensionPropertiesClob;
    }

    public void setCharDimensionPropertiesClob(Clob charDimensionPropertiesClob) throws Exception {
        this.charDimensionPropertiesClob = charDimensionPropertiesClob;
        this.charDimensionProperties = StringHelper.clobToString(charDimensionPropertiesClob);
    }

    public String getCharDimensionProperties() {
        return charDimensionProperties;
    }

    public void setCharDimensionProperties(String charDimensionProperties) throws Exception {
        this.charDimensionProperties = charDimensionProperties;
        this.charDimensionPropertiesClob = StringHelper.stringToClob(charDimensionProperties);
    }

    @Override
    public String toString() {
        return "ReceiverResult{" + "critCode=" + critCode + ", critRev=" + critRev + ", passQty=" + passQty + ", failQty=" + failQty + ", gageSn=" + gageSn + ", loginId=" + loginId + ", measurements=" + measurements + ", skillLevel=" + skillLevel + ", operationStatus=" + operationStatus + ", resultMtsn=" + resultMtsn + ", critSn=" + critSn + ", revisionDate=" + revisionDate + ", critType=" + critType + ", critCodeOrder=" + critCodeOrder + ", critGroupOrder=" + critGroupOrder + ", aql=" + aql + ", planCode=" + planCode + ", inspectionLevel=" + inspectionLevel + ", sampleSize=" + sampleSize + ", rejectQty=" + rejectQty + ", percentQty=" + percentQty + ", businessUnit=" + businessUnit + ", revision=" + revision + ", isTextRevised=" + isTextRevised + ", originatingBusinessUnit=" + originatingBusinessUnit + ", defectCode=" + defectCode + ", childNcsn=" + childNcsn + ", cp=" + cp + ", cpk=" + cpk + ", mean=" + mean + ", stddev=" + stddev + ", faiResultTrace=" + faiResultTrace + ", intCritType=" + intCritType + ", faiComplete=" + faiComplete + ", resultAttachmentGrp=" + resultAttachmentGrp + ", blankCritDesc=" + blankCritDesc + ", blankClassification=" + blankClassification + ", blankInstMtsn=" + blankInstMtsn + ", defectLocation=" + defectLocation + ", instAttachmentGrp=" + instAttachmentGrp + ", sampDiscontinue=" + sampDiscontinue + ", kCriterion=" + kCriterion + ", critIs100PctRequired=" + critIs100PctRequired + ", currentLevel=" + currentLevel + ", fValue=" + fValue + ", kQualityIndex=" + kQualityIndex + ", fCriterion=" + fCriterion + '}';
    }
    
}
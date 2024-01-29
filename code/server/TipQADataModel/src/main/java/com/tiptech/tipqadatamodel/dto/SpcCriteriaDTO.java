// LINT_TAG 310347CD142FE9CAB6B3AB1ABE0252AC89078419FBD32B85BBC647980F40DDF3
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

public class SpcCriteriaDTO {

    private long critSn;
    private String partNumber;
    private String partRevision;
    private String operationCode;
    private String critCode;
    private String critDesc;
    private long critRev;
    private BigDecimal aql;
    private String measurementReq;
    private Date critDate;
    private String whoModified;
    private Long sampleSize;
    private BigDecimal specMin;
    private BigDecimal target;
    private BigDecimal specMax;
    private String units2;
    private Long displayOrder;
    private Long instMtsn;
    private BigDecimal xlcl;
    private BigDecimal xucl;
    private BigDecimal rlcl;
    private BigDecimal rucl;
    private Long numSubgroups;
    private String chartLimitStyle;
    private String chartType;
    private BigDecimal pchartFracDef;
    private String pchartPlotLcl;
    private String chartSubtype;
    private String modLinkFrom;
    private long attachmentGrp;
    private String businessUnit;
    private Long stepOrder;
    private Long subStepOrder;
    private long spcCriteriaPk;
    private long spcCriteriaExtPk;
    private String critType; // "S" for specific criteria, "C" for common criteria
    private String method; // "%" for percentage, "FIXED" for fixed sample size

    public long getSpcCriteriaPk() {
        return spcCriteriaPk;
    }

    public void setSpcCriteriaPk(long spcCriteriaPk) {
        this.spcCriteriaPk = spcCriteriaPk;
    }

    public long getSpcCriteriaExtPk() {
        return spcCriteriaExtPk;
    }

    public void setSpcCriteriaExtPk(long spcCriteriaExtPk) {
        this.spcCriteriaExtPk = spcCriteriaExtPk;
    }

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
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

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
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

    public long getCritRev() {
        return critRev;
    }

    public void setCritRev(long critRev) {
        this.critRev = critRev;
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

    public Long getSampleSize() {
        return sampleSize;
    }

    public void setSampleSize(Long sampleSize) {
        this.sampleSize = sampleSize;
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

    public Long getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Long displayOrder) {
        this.displayOrder = displayOrder;
    }

    public Long getInstMtsn() {
        return instMtsn;
    }

    public void setInstMtsn(Long instMtsn) {
        this.instMtsn = instMtsn;
    }

    public BigDecimal getXlcl() {
        return xlcl;
    }

    public void setXlcl(BigDecimal xlcl) {
        this.xlcl = xlcl;
    }

    public BigDecimal getXucl() {
        return xucl;
    }

    public void setXucl(BigDecimal xucl) {
        this.xucl = xucl;
    }

    public BigDecimal getRlcl() {
        return rlcl;
    }

    public void setRlcl(BigDecimal rlcl) {
        this.rlcl = rlcl;
    }

    public BigDecimal getRucl() {
        return rucl;
    }

    public void setRucl(BigDecimal rucl) {
        this.rucl = rucl;
    }

    public Long getNumSubgroups() {
        return numSubgroups;
    }

    public void setNumSubgroups(Long numSubgroups) {
        this.numSubgroups = numSubgroups;
    }

    public String getChartLimitStyle() {
        return chartLimitStyle;
    }

    public void setChartLimitStyle(String chartLimitStyle) {
        this.chartLimitStyle = chartLimitStyle;
    }

    public String getChartType() {
        return chartType;
    }

    public void setChartType(String chartType) {
        this.chartType = chartType;
    }

    public BigDecimal getPchartFracDef() {
        return pchartFracDef;
    }

    public void setPchartFracDef(BigDecimal pchartFracDef) {
        this.pchartFracDef = pchartFracDef;
    }

    public String getPchartPlotLcl() {
        return pchartPlotLcl;
    }

    public void setPchartPlotLcl(String pchartPlotLcl) {
        this.pchartPlotLcl = pchartPlotLcl;
    }

    public String getChartSubtype() {
        return chartSubtype;
    }

    public void setChartSubtype(String chartSubtype) {
        this.chartSubtype = chartSubtype;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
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

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }

    public String getMethod() {
        return method;
    }

    public void setMethod(String method) {
        this.method = method;
    }

}



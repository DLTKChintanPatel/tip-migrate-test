// LINT_TAG D6BE0505175719AE3FA72F32B94C8C6ABDD3078BE36AAA78E7F86059E32CC368
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;



public class SpcSubgroupDTO {

    private long sessionSn;
    private long critSn;
    private String workOrder;
    private String operationCode;
    private String partNumber;
    private String partRevision;
    private String employee;
    private String machine;
    private Long critRev;
    private String critType;
    private BigDecimal xbar;
    private BigDecimal range;
    private BigDecimal rucl;
    private BigDecimal rlcl;
    private String clMethod;
    private String xclude;
    private Long resultMtsn;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date revisionDate;
    private BigDecimal minMeasure;
    private BigDecimal maxMeasure;
    private BigDecimal xucl;
    private BigDecimal xlcl;
    private Long resultId;
    private String businessUnit;
    private BigDecimal cpClCalc;
    private BigDecimal cpkClCalc;
    private BigDecimal xbarBar;
    private BigDecimal RBar;
    private String xbar1OutsideZoneA;
    private String xbar2Of3SuccInZoneA;
    private String xbar4Of5SuccInZoneB;
    private String xbar8SuccInZoneC;
    private String xbar9SuccInZoneC;
    private String xbar6ConsTrend;
    private String xbar14ConsAlt;
    private String xbar8ConsNotInZoneC;
    private String xbar15ConsInZoneC;
    private String range1OutsideZoneA;
    private String range2Of3SuccInZoneA;
    private String range4Of5SuccInZoneB;
    private String range8SuccInZoneC;
    private String range9SuccInZoneC;
    private String range6ConsTrend;
    private String range14ConsAlt;
    private String range8ConsNotInZoneC;
    private String range15ConsInZoneC;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date sessionDate;
    private Long mtsn;
    private Long modLinkSn;
    private String modLinkFrom;
    private Long stepOrder;
    private Long stepOrderSub;
    private String critCode;
    private String critDesc;
    private String partDesc;
    private String receiverNum;
    private String employeeName;
    private BigDecimal aql;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date critDate;
    private String whoModified;
    private Long sampleSize;
    private BigDecimal specMin;
    private BigDecimal target;
    private BigDecimal specMax;
    private String units2;
    private Long displayOrder;
    private Long instMtsn;
    private Long numSubgroups;
    private String chartLimitStyle;
    private String chartType;
    private BigDecimal pchartFracDef;
    private String pchartPlotLcl;
    private String chartSubtype;
    private Long attachmentGrp;
    private String workCenter;

    public String getXbar9SuccInZoneC() {
        return xbar9SuccInZoneC;
    }

    public void setXbar9SuccInZoneC(String xbar9SuccInZoneC) {
        this.xbar9SuccInZoneC = xbar9SuccInZoneC;
    }

    public String getRange9SuccInZoneC() {
        return range9SuccInZoneC;
    }

    public void setRange9SuccInZoneC(String range9SuccInZoneC) {
        this.range9SuccInZoneC = range9SuccInZoneC;
    }
    
    public long getSessionSn() {
        return sessionSn;
    }

    public void setSessionSn(long sessionSn) {
        this.sessionSn = sessionSn;
    }

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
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

    public String getEmployee() {
        return employee;
    }

    public void setEmployee(String employee) {
        this.employee = employee;
    }

    public String getMachine() {
        return machine;
    }

    public void setMachine(String machine) {
        this.machine = machine;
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

    public BigDecimal getXbar() {
        return xbar;
    }

    public void setXbar(BigDecimal xbar) {
        this.xbar = xbar;
    }

    public BigDecimal getRange() {
        return range;
    }

    public void setRange(BigDecimal range) {
        this.range = range;
    }

    public BigDecimal getRucl() {
        return rucl;
    }

    public void setRucl(BigDecimal rucl) {
        this.rucl = rucl;
    }

    public BigDecimal getRlcl() {
        return rlcl;
    }

    public void setRlcl(BigDecimal rlcl) {
        this.rlcl = rlcl;
    }

    public String getClMethod() {
        return clMethod;
    }

    public void setClMethod(String clMethod) {
        this.clMethod = clMethod;
    }
    
    public String getXclude() {
        return xclude;
    }

    public void setXclude(String xclude) {
        this.xclude = xclude;
    }

    public Long getResultMtsn() {
        return resultMtsn;
    }

    public void setResultMtsn(Long resultMtsn) {
        this.resultMtsn = resultMtsn;
    }

    public Date getRevisionDate() {
        return revisionDate;
    }

    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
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

    public BigDecimal getXucl() {
        return xucl;
    }

    public void setXucl(BigDecimal xucl) {
        this.xucl = xucl;
    }

    public BigDecimal getXlcl() {
        return xlcl;
    }

    public void setXlcl(BigDecimal xlcl) {
        this.xlcl = xlcl;
    }

    public Long getResultId() {
        return resultId;
    }

    public void setResultId(Long resultId) {
        this.resultId = resultId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public BigDecimal getCpClCalc() {
        return cpClCalc;
    }

    public void setCpClCalc(BigDecimal cpClCalc) {
        this.cpClCalc = cpClCalc;
    }

    public BigDecimal getCpkClCalc() {
        return cpkClCalc;
    }

    public void setCpkClCalc(BigDecimal cpkClCalc) {
        this.cpkClCalc = cpkClCalc;
    }

    public BigDecimal getXbarBar() {
        return xbarBar;
    }

    public void setXbarBar(BigDecimal xbarBar) {
        this.xbarBar = xbarBar;
    }

    public BigDecimal getRBar() {
        return RBar;
    }

    public void setRBar(BigDecimal RBar) {
        this.RBar = RBar;
    }

    public String getXbar1OutsideZoneA() {
        return xbar1OutsideZoneA;
    }

    public void setXbar1OutsideZoneA(String xbar1OutsideZoneA) {
        this.xbar1OutsideZoneA = xbar1OutsideZoneA;
    }

    public String getXbar2Of3SuccInZoneA() {
        return xbar2Of3SuccInZoneA;
    }

    public void setXbar2Of3SuccInZoneA(String xbar2Of3SuccInZoneA) {
        this.xbar2Of3SuccInZoneA = xbar2Of3SuccInZoneA;
    }

    public String getXbar4Of5SuccInZoneB() {
        return xbar4Of5SuccInZoneB;
    }

    public void setXbar4Of5SuccInZoneB(String xbar4Of5SuccInZoneB) {
        this.xbar4Of5SuccInZoneB = xbar4Of5SuccInZoneB;
    }

    public String getXbar8SuccInZoneC() {
        return xbar8SuccInZoneC;
    }

    public void setXbar8SuccInZoneC(String xbar8SuccInZoneC) {
        this.xbar8SuccInZoneC = xbar8SuccInZoneC;
    }

    public String getXbar6ConsTrend() {
        return xbar6ConsTrend;
    }

    public void setXbar6ConsTrend(String xbar6ConsTrend) {
        this.xbar6ConsTrend = xbar6ConsTrend;
    }

    public String getXbar14ConsAlt() {
        return xbar14ConsAlt;
    }

    public void setXbar14ConsAlt(String xbar14ConsAlt) {
        this.xbar14ConsAlt = xbar14ConsAlt;
    }

    public String getXbar8ConsNotInZoneC() {
        return xbar8ConsNotInZoneC;
    }

    public void setXbar8ConsNotInZoneC(String xbar8ConsNotInZoneC) {
        this.xbar8ConsNotInZoneC = xbar8ConsNotInZoneC;
    }

    public String getXbar15ConsInZoneC() {
        return xbar15ConsInZoneC;
    }

    public void setXbar15ConsInZoneC(String xbar15ConsInZoneC) {
        this.xbar15ConsInZoneC = xbar15ConsInZoneC;
    }

    public String getRange1OutsideZoneA() {
        return range1OutsideZoneA;
    }

    public void setRange1OutsideZoneA(String range1OutsideZoneA) {
        this.range1OutsideZoneA = range1OutsideZoneA;
    }

    public String getRange2Of3SuccInZoneA() {
        return range2Of3SuccInZoneA;
    }

    public void setRange2Of3SuccInZoneA(String range2Of3SuccInZoneA) {
        this.range2Of3SuccInZoneA = range2Of3SuccInZoneA;
    }

    public String getRange4Of5SuccInZoneB() {
        return range4Of5SuccInZoneB;
    }

    public void setRange4Of5SuccInZoneB(String range4Of5SuccInZoneB) {
        this.range4Of5SuccInZoneB = range4Of5SuccInZoneB;
    }

    public String getRange8SuccInZoneC() {
        return range8SuccInZoneC;
    }

    public void setRange8SuccInZoneC(String range8SuccInZoneC) {
        this.range8SuccInZoneC = range8SuccInZoneC;
    }

    public String getRange6ConsTrend() {
        return range6ConsTrend;
    }

    public void setRange6ConsTrend(String range6ConsTrend) {
        this.range6ConsTrend = range6ConsTrend;
    }

    public String getRange14ConsAlt() {
        return range14ConsAlt;
    }

    public void setRange14ConsAlt(String range14ConsAlt) {
        this.range14ConsAlt = range14ConsAlt;
    }

    public String getRange8ConsNotInZoneC() {
        return range8ConsNotInZoneC;
    }

    public void setRange8ConsNotInZoneC(String range8ConsNotInZoneC) {
        this.range8ConsNotInZoneC = range8ConsNotInZoneC;
    }

    public String getRange15ConsInZoneC() {
        return range15ConsInZoneC;
    }

    public void setRange15ConsInZoneC(String range15ConsInZoneC) {
        this.range15ConsInZoneC = range15ConsInZoneC;
    }

    public Date getSessionDate() {
        return sessionDate;
    }

    public void setSessionDate(Date sessionDate) {
        this.sessionDate = sessionDate;
    }

    public Long getMtsn() {
        return mtsn;
    }

    public void setMtsn(Long mtsn) {
        this.mtsn = mtsn;
    }

    public Long getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(Long modLinkSn) {
        this.modLinkSn = modLinkSn;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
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

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getReceiverNum() {
        return receiverNum;
    }

    public void setReceiverNum(String receiverNum) {
        this.receiverNum = receiverNum;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }

    public BigDecimal getAql() {
        return aql;
    }

    public void setAql(BigDecimal aql) {
        this.aql = aql;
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

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }
}



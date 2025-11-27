// LINT_TAG E9E9C4738E885FA3A7E0F42376FE31277B982BC14F5B3EE4A7033E2F867313D4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.interfaces.GtMasterIF;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Paul
 */
public class GtProcessItemDTO extends GtMaster implements GtMasterIF {

    private Long gtsn;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date startDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date completeDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date crCalDueDate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date nextCalDate;
    private String endLoginid;
    private String vNumber;
    private String crSiteCode;
    private String calComplete;
    private String crPmComplete;
    private String crCertificateNum;
    private BigDecimal crCalibrationCost;
    private String calAdjReq;
    private Long ncsn;
    private String calPassFail;
    private Long calRecordMtsn;
    private Long remarkGrp;
    private String calAuthor;
    private String calWhoModified;
    private Date calDateModified;
    private BigDecimal temperature;
    private BigDecimal humidity;
    private String calCommRefNum;
    private String vName;
    private String pmType;
    private Date lastPmDate;
    private Date nextPmDate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date pmDueDate;
    private String pmStatus;
    private String pmComplete;
    private String intervalType;
    private BigDecimal pmIntervalFrequency;
    private String maintainedIntOrExt;
    private String crCommRefNum;
    private String procedureCodeToDisplay;
    private Long gtPmSn;
    private String inspStatus;
    private String compositeKey;

    private List<CustomDataDTO> additionalFields;

    public GtProcessItemDTO() {
    }

    public Long getGtsn() {
        return gtsn;
    }

    public void setGtsn(Long gtsn) {
        this.gtsn = gtsn;
    }

    public Date getStartDate() {
        return startDate;
    }

    public void setStartDate(Date startDate) {
        this.startDate = startDate;
    }

    public Date getCompleteDate() {
        return completeDate;
    }

    public void setCompleteDate(Date completeDate) {
        this.completeDate = completeDate;
    }

    public Date getCrCalDueDate() {
        return crCalDueDate;
    }

    public void setCrCalDueDate(Date crCalDueDate) {
        this.crCalDueDate = crCalDueDate;
    }

    public Date getNextCalDate() {
        return nextCalDate;
    }

    public void setNextCalDate(Date nextCalDate) {
        this.nextCalDate = nextCalDate;
    }

    public String getEndLoginid() {
        return endLoginid;
    }

    public void setEndLoginid(String endLoginid) {
        this.endLoginid = endLoginid;
    }

    public String getvNumber() {
        return vNumber;
    }

    public void setvNumber(String vNumber) {
        this.vNumber = vNumber;
    }

    public String getCrSiteCode() {
        return crSiteCode;
    }

    public void setCrSiteCode(String crSiteCode) {
        this.crSiteCode = crSiteCode;
    }

    public String getCalComplete() {
        return calComplete;
    }

    public void setCalComplete(String calComplete) {
        this.calComplete = calComplete;
    }

    public String getCrPmComplete() {
        return crPmComplete;
    }

    public void setCrPmComplete(String crPmComplete) {
        this.crPmComplete = crPmComplete;
    }

    public String getCrCertificateNum() {
        return crCertificateNum;
    }

    public void setCrCertificateNum(String crCertificateNum) {
        this.crCertificateNum = crCertificateNum;
    }

    public BigDecimal getCrCalibrationCost() {
        return crCalibrationCost;
    }

    public void setCrCalibrationCost(BigDecimal crCalibrationCost) {
        this.crCalibrationCost = crCalibrationCost;
    }

    public String getCalAdjReq() {
        return calAdjReq;
    }

    public void setCalAdjReq(String calAdjReq) {
        this.calAdjReq = calAdjReq;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getCalPassFail() {
        return calPassFail;
    }

    public void setCalPassFail(String calPassFail) {
        this.calPassFail = calPassFail;
    }

    public Long getCalRecordMtsn() {
        return calRecordMtsn;
    }

    public void setCalRecordMtsn(Long calRecordMtsn) {
        this.calRecordMtsn = calRecordMtsn;
    }

    public Long getRemarkGrp() {
        return remarkGrp;
    }

    public void setRemarkGrp(Long remarkGrp) {
        this.remarkGrp = remarkGrp;
    }

    public String getCalAuthor() {
        return calAuthor;
    }

    public void setCalAuthor(String calAuthor) {
        this.calAuthor = calAuthor;
    }

    public String getCalWhoModified() {
        return calWhoModified;
    }

    public void setCalWhoModified(String calWhoModified) {
        this.calWhoModified = calWhoModified;
    }

    public Date getCalDateModified() {
        return calDateModified;
    }

    public void setCalDateModified(Date calDateModified) {
        this.calDateModified = calDateModified;
    }

    public BigDecimal getTemperature() {
        return temperature;
    }

    public void setTemperature(BigDecimal temperature) {
        this.temperature = temperature;
    }

    public BigDecimal getHumidity() {
        return humidity;
    }

    public void setHumidity(BigDecimal humidity) {
        this.humidity = humidity;
    }

    public String getCalCommRefNum() {
        return calCommRefNum;
    }

    public void setCalCommRefNum(String calCommRefNum) {
        this.calCommRefNum = calCommRefNum;
    }

    public String getvName() {
        return vName;
    }

    public void setvName(String vName) {
        this.vName = vName;
    }

    public String getPmType() {
        return pmType;
    }

    public void setPmType(String pmType) {
        this.pmType = pmType;
    }

    public Date getLastPmDate() {
        return lastPmDate;
    }

    public void setLastPmDate(Date lastPmDate) {
        this.lastPmDate = lastPmDate;
    }

    public Date getNextPmDate() {
        return nextPmDate;
    }

    public void setNextPmDate(Date nextPmDate) {
        this.nextPmDate = nextPmDate;
    }

    public Date getPmDueDate() {
        return pmDueDate;
    }

    public void setPmDueDate(Date pmDueDate) {
        this.pmDueDate = pmDueDate;
    }

    public String getPmStatus() {
        return pmStatus;
    }

    public void setPmStatus(String pmStatus) {
        this.pmStatus = pmStatus;
    }

    public String getPmComplete() {
        return pmComplete;
    }

    public void setPmComplete(String pmComplete) {
        this.pmComplete = pmComplete;
    }

    public String getIntervalType() {
        return intervalType;
    }

    public void setIntervalType(String intervalType) {
        this.intervalType = intervalType;
    }

    public BigDecimal getPmIntervalFrequency() {
        return pmIntervalFrequency;
    }

    public void setPmIntervalFrequency(BigDecimal pmIntervalFrequency) {
        this.pmIntervalFrequency = pmIntervalFrequency;
    }

    public String getMaintainedIntOrExt() {
        return maintainedIntOrExt;
    }

    public void setMaintainedIntOrExt(String maintainedIntOrExt) {
        this.maintainedIntOrExt = maintainedIntOrExt;
    }

    public String getCrCommRefNum() {
        return crCommRefNum;
    }

    public void setCrCommRefNum(String crCommRefNum) {
        this.crCommRefNum = crCommRefNum;
    }

    public Long getGtPmSn() {
        return gtPmSn;
    }

    public void setGtPmSn(Long gtPmSn) {
        this.gtPmSn = gtPmSn;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

    public String getProcedureCodeToDisplay() {
        return procedureCodeToDisplay;
    }

    public void setProcedureCodeToDisplay(String procedureCodeToDisplay) {
        this.procedureCodeToDisplay = procedureCodeToDisplay;
    }

    public String getCompositeKey() {
        return compositeKey;
    }

    public void setCompositeKey(String compositeKey) {
        this.compositeKey = compositeKey;
    }
}

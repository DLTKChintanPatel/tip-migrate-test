// LINT_TAG 1FB7342D946FD2EA55B54D8732D83A14C2D2EEC493BCCC99EFBF88893CC53620
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author SriHarsha
 */
public class GtPreventMaintenanceRequestDTO extends BaseDTO{
    
    private String toolNum;
    private String pmType;
    private String businessUnit;
    private String commRefNum;
    private String maintainedIntOrExt;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date lastPmDate;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date pmDueDate;
    private String certificateNum;
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date escPmDate;
    private String escPmLoginid;
    private String pmStatus;
    private String pmComplete;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date completeDate;
    private Long ncsn;
    private Long gtsn;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date nextPmDate;
    @JsonProperty("VNumber")
    private String VNumber;
    private Long pmFrequency;
    private Long pmTotalNumUses;
    private Long pmCalUses;
    private String intervalType;
    private BigDecimal pmIntervalFrequency;
    private BigDecimal intervalsQtyToDate;
    private long gtPmSn;
    private String pmMaintUpdated;
    private BigDecimal pmIntervalsDue;
    private BigDecimal pmLastIntervalCompleted;
    private boolean isNew;
    private boolean isDeleted;


    public GtPreventMaintenanceRequestDTO() {
    }

    public GtPreventMaintenanceRequestDTO(String toolNum, String businessUnit) {
        this.toolNum = toolNum;
        this.businessUnit = businessUnit;
    }

    /**
     * @return the toolNum
     */
    public String getToolNum() {
        return toolNum;
    }

    /**
     * @param toolNum the toolNum to set
     */
    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    /**
     * @return the pmType
     */
    public String getPmType() {
        return pmType;
    }

    /**
     * @param pmType the pmType to set
     */
    public void setPmType(String pmType) {
        this.pmType = pmType;
    }

    /**
     * @return the businessUnit
     */
    public String getBusinessUnit() {
        return businessUnit;
    }

    /**
     * @param businessUnit the businessUnit to set
     */
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    /**
     * @return the commRefNum
     */
    public String getCommRefNum() {
        return commRefNum;
    }

    /**
     * @param commRefNum the commRefNum to set
     */
    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    /**
     * @return the maintainedIntOrExt
     */
    public String getMaintainedIntOrExt() {
        return maintainedIntOrExt;
    }

    /**
     * @param maintainedIntOrExt the maintainedIntOrExt to set
     */
    public void setMaintainedIntOrExt(String maintainedIntOrExt) {
        this.maintainedIntOrExt = maintainedIntOrExt;
    }

    /**
     * @return the lastPmDate
     */
    public Date getLastPmDate() {
        return lastPmDate;
    }

    /**
     * @param lastPmDate the lastPmDate to set
     */
    public void setLastPmDate(Date lastPmDate) {
        this.lastPmDate = lastPmDate;
    }

    /**
     * @return the pmDueDate
     */
    public Date getPmDueDate() {
        return pmDueDate;
    }

    /**
     * @param pmDueDate the pmDueDate to set
     */
    public void setPmDueDate(Date pmDueDate) {
        this.pmDueDate = pmDueDate;
    }

    /**
     * @return the certificateNum
     */
    public String getCertificateNum() {
        return certificateNum;
    }

    /**
     * @param certificateNum the certificateNum to set
     */
    public void setCertificateNum(String certificateNum) {
        this.certificateNum = certificateNum;
    }

    /**
     * @return the whoModified
     */
    public String getWhoModified() {
        return whoModified;
    }

    /**
     * @param whoModified the whoModified to set
     */
    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    /**
     * @return the dateModified
     */
    public Date getDateModified() {
        return dateModified;
    }

    /**
     * @param dateModified the dateModified to set
     */
    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    /**
     * @return the escPmDate
     */
    public Date getEscPmDate() {
        return escPmDate;
    }

    /**
     * @param escPmDate the escPmDate to set
     */
    public void setEscPmDate(Date escPmDate) {
        this.escPmDate = escPmDate;
    }

    /**
     * @return the escPmLoginid
     */
    public String getEscPmLoginid() {
        return escPmLoginid;
    }

    /**
     * @param escPmLoginid the escPmLoginid to set
     */
    public void setEscPmLoginid(String escPmLoginid) {
        this.escPmLoginid = escPmLoginid;
    }

    /**
     * @return the pmStatus
     */
    public String getPmStatus() {
        return pmStatus;
    }

    /**
     * @param pmStatus the pmStatus to set
     */
    public void setPmStatus(String pmStatus) {
        this.pmStatus = pmStatus;
    }

    /**
     * @return the pmComplete
     */
    public String getPmComplete() {
        return pmComplete;
    }

    /**
     * @param pmComplete the pmComplete to set
     */
    public void setPmComplete(String pmComplete) {
        this.pmComplete = pmComplete;
    }

    /**
     * @return the completeDate
     */
    public Date getCompleteDate() {
        return completeDate;
    }

    /**
     * @param completeDate the completeDate to set
     */
    public void setCompleteDate(Date completeDate) {
        this.completeDate = completeDate;
    }

    /**
     * @return the ncsn
     */
    public Long getNcsn() {
        return ncsn;
    }

    /**
     * @param ncsn the ncsn to set
     */
    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    /**
     * @return the gtsn
     */
    public Long getGtsn() {
        return gtsn;
    }

    /**
     * @param gtsn the gtsn to set
     */
    public void setGtsn(Long gtsn) {
        this.gtsn = gtsn;
    }

    /**
     * @return the nextPmDate
     */
    public Date getNextPmDate() {
        return nextPmDate;
    }

    /**
     * @param nextPmDate the nextPmDate to set
     */
    public void setNextPmDate(Date nextPmDate) {
        this.nextPmDate = nextPmDate;
    }

    /**
     * @return the VNumber
     */
    public String getVNumber() {
        return VNumber;
    }

    /**
     * @param VNumber the VNumber to set
     */
    public void setVNumber(String VNumber) {
        this.VNumber = VNumber;
    }

    /**
     * @return the pmFrequency
     */
    public Long getPmFrequency() {
        return pmFrequency;
    }

    /**
     * @param pmFrequency the pmFrequency to set
     */
    public void setPmFrequency(Long pmFrequency) {
        this.pmFrequency = pmFrequency;
    }

    /**
     * @return the pmTotalNumUses
     */
    public Long getPmTotalNumUses() {
        return pmTotalNumUses;
    }

    /**
     * @param pmTotalNumUses the pmTotalNumUses to set
     */
    public void setPmTotalNumUses(Long pmTotalNumUses) {
        this.pmTotalNumUses = pmTotalNumUses;
    }

    /**
     * @return the pmCalUses
     */
    public Long getPmCalUses() {
        return pmCalUses;
    }

    /**
     * @param pmCalUses the pmCalUses to set
     */
    public void setPmCalUses(Long pmCalUses) {
        this.pmCalUses = pmCalUses;
    }

    /**
     * @return the intervalType
     */
    public String getIntervalType() {
        return intervalType;
    }

    /**
     * @param intervalType the intervalType to set
     */
    public void setIntervalType(String intervalType) {
        this.intervalType = intervalType;
    }

    /**
     * @return the pmIntervalFrequency
     */
    public BigDecimal getPmIntervalFrequency() {
        return pmIntervalFrequency;
    }

    /**
     * @param pmIntervalFrequency the pmIntervalFrequency to set
     */
    public void setPmIntervalFrequency(BigDecimal pmIntervalFrequency) {
        this.pmIntervalFrequency = pmIntervalFrequency;
    }

    /**
     * @return the intervalsQtyToDate
     */
    public BigDecimal getIntervalsQtyToDate() {
        return intervalsQtyToDate;
    }

    /**
     * @param intervalsQtyToDate the intervalsQtyToDate to set
     */
    public void setIntervalsQtyToDate(BigDecimal intervalsQtyToDate) {
        this.intervalsQtyToDate = intervalsQtyToDate;
    }

    /**
     * @return the gtPmSn
     */
    public long getGtPmSn() {
        return gtPmSn;
    }

    /**
     * @param gtPmSn the gtPmSn to set
     */
    public void setGtPmSn(long gtPmSn) {
        this.gtPmSn = gtPmSn;
    }

    /**
     * @return the pmMaintUpdated
     */
    public String getPmMaintUpdated() {
        return pmMaintUpdated;
    }

    /**
     * @param pmMaintUpdated the pmMaintUpdated to set
     */
    public void setPmMaintUpdated(String pmMaintUpdated) {
        this.pmMaintUpdated = pmMaintUpdated;
    }

    /**
     * @return the pmIntervalsDue
     */
    public BigDecimal getPmIntervalsDue() {
        return pmIntervalsDue;
    }

    /**
     * @param pmIntervalsDue the pmIntervalsDue to set
     */
    public void setPmIntervalsDue(BigDecimal pmIntervalsDue) {
        this.pmIntervalsDue = pmIntervalsDue;
    }

    /**
     * @return the pmLastIntervalCompleted
     */
    public BigDecimal getPmLastIntervalCompleted() {
        return pmLastIntervalCompleted;
    }

    /**
     * @param pmLastIntervalCompleted the pmLastIntervalCompleted to set
     */
    public void setPmLastIntervalCompleted(BigDecimal pmLastIntervalCompleted) {
        this.pmLastIntervalCompleted = pmLastIntervalCompleted;
    }

    /**
     * @return the isNew
     */
    public boolean isIsNew() {
        return isNew;
    }

    /**
     * @param isNew the isNew to set
     */
    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(boolean isDeleted) {
        this.isDeleted = isDeleted;
    }
    
}

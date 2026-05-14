// LINT_TAG 187DC54BA0AC9159126176A84A581D9F2415DF2CFD0DA2714E1BD8881D3F41B7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "IP_SAMP_LEVEL_HIST")
public class IpSampLevelHist extends DomainBase{

    @EmbeddedId
    private IpSampLevelHistId ipSampLevelHistId;
    @Transient
    private String planCode;
    @Column(name = "CURR_LEVEL", length = 8)
    private String currLevel;
    @Column(name = "PREV_LEVEL", length = 8)
    private String prevLevel;
    @Column(name = "CHANGE_DIRECTION", length = 1)
    private String changeDirection;
    @Column(name = "CHANGE_ID", length = 8)
    private String changeId;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "CHANGE_DATE", length = 7)
    private Date changeDate;
    @Column(name = "CHANGE_SOURCE", length = 1)
    private String changeSource;
    @Column(name = "CHANGE_REASON", length = 21)
    private String changeReason;
    @Transient
    private long currLvlRev;
    @Column(name = "USE_AS_SAMP", nullable = false, length = 1)
    private String useAsSamp;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "NC_START_DATE", nullable = false, length = 7)
    private Date ncStartDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "IP_START_DATE", nullable = false, length = 7)
    private Date ipStartDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "SCR_START_DATE", nullable = false, length = 7)
    private Date scrStartDate;
    @Transient
    private String businessUnit;
    @Column(name = "DISCONTINUE", nullable = false, length = 1)
    private String discontinue;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "CHANGE_EVENT", length = 7)
    private Date changeEvent;
    @Transient
    private long ipMasterPk;
    @Column(name = "IPSN")
    private Long ipsn;

    public IpSampLevelHist() {
        this.ipSampLevelHistId = new IpSampLevelHistId();
    }

    public IpSampLevelHistId getIpSampLevelHistId() {
        return ipSampLevelHistId;
    }

    public void setIpSampLevelHistId(IpSampLevelHistId ipSampLevelHistId) {
        this.ipSampLevelHistId = ipSampLevelHistId;
        this.planCode = ipSampLevelHistId.getPlanCode();
        this.businessUnit = ipSampLevelHistId.getBusinessUnit();
        this.ipMasterPk = ipSampLevelHistId.getIpMasterPk();
        this.currLvlRev = ipSampLevelHistId.getCurrLvlRev();
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
        this.ipSampLevelHistId.setPlanCode(planCode);
    }

    public String getCurrLevel() {
        return currLevel;
    }

    public void setCurrLevel(String currLevel) {
        this.currLevel = currLevel;
    }

    public String getPrevLevel() {
        return prevLevel;
    }

    public void setPrevLevel(String prevLevel) {
        this.prevLevel = prevLevel;
    }

    public String getChangeDirection() {
        return changeDirection;
    }

    public void setChangeDirection(String changeDirection) {
        this.changeDirection = changeDirection;
    }

    public String getChangeId() {
        return changeId;
    }

    public void setChangeId(String changeId) {
        this.changeId = changeId;
    }

    public Date getChangeDate() {
        return changeDate;
    }

    public void setChangeDate(Date changeDate) {
        this.changeDate = changeDate;
    }

    public String getChangeSource() {
        return changeSource;
    }

    public void setChangeSource(String changeSource) {
        this.changeSource = changeSource;
    }

    public String getChangeReason() {
        return changeReason;
    }

    public void setChangeReason(String changeReason) {
        this.changeReason = changeReason;
    }

    public long getCurrLvlRev() {
        return currLvlRev;
    }

    public void setCurrLvlRev(long currLvlRev) {
        this.currLvlRev = currLvlRev;
        this.ipSampLevelHistId.setCurrLvlRev(currLvlRev);
    }

    public String getUseAsSamp() {
        return useAsSamp;
    }

    public void setUseAsSamp(String useAsSamp) {
        this.useAsSamp = useAsSamp;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public Date getNcStartDate() {
        return ncStartDate;
    }

    public void setNcStartDate(Date ncStartDate) {
        this.ncStartDate = ncStartDate;
    }

    public Date getIpStartDate() {
        return ipStartDate;
    }

    public void setIpStartDate(Date ipStartDate) {
        this.ipStartDate = ipStartDate;
    }

    public Date getScrStartDate() {
        return scrStartDate;
    }

    public void setScrStartDate(Date scrStartDate) {
        this.scrStartDate = scrStartDate;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.ipSampLevelHistId.setBusinessUnit(businessUnit);
    }

    public String getDiscontinue() {
        return discontinue;
    }

    public void setDiscontinue(String discontinue) {
        this.discontinue = discontinue;
    }

    public Date getChangeEvent() {
        return changeEvent;
    }

    public void setChangeEvent(Date changeEvent) {
        this.changeEvent = changeEvent;
    }

    public long getIpMasterPk() {
        return ipMasterPk;
    }

    public void setIpMasterPk(long ipMasterPk) {
        this.ipMasterPk = ipMasterPk;
        this.ipSampLevelHistId.setIpMasterPk(ipMasterPk);
    }

    public Long getIpsn() {
        return ipsn;
    }

    public void setIpsn(Long ipsn) {
        this.ipsn = ipsn;
    }
    
    
}
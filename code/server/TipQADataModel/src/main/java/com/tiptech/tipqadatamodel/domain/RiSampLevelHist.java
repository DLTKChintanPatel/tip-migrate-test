// LINT_TAG FE9C921E5C8C691130102799E76A99D3E771AD8C2B9DD509D24C13E076837C73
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

/**
 *
 * @author Dhaivat
 */
@Entity
@Table(name = "RI_SAMP_LEVEL_HIST")
public class RiSampLevelHist extends DomainBase{
    @EmbeddedId
    private RiSampLevelHistId riSampLevelHistId;
    @Transient
    private String planCode;
    @Column(name = "CURR_LEVEL", length = 20)
    private String currLevel;
    @Column(name = "PREV_LEVEL", length = 20)
    private String prevLevel;
    @Column(name = "CHANGE_DIRECTION", length = 1)
    private String changeDirection;
    @Column(name = "CHANGE_ID", length = 8)
    private String changeId;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "CHANGE_DATE", length = 7)
    private Date changeDate;
    @Column(name = "CHANGE_SOURCE", length = 1)
    private String changeSource;
    @Column(name = "CHANGE_REASON", length = 21)
    private String changeReason;
    @Transient
    private Long currLvlRev;
    @Column(name = "USE_AS_SAMP", nullable = false, length = 1)
    private String useAsSamp;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;
    @Transient
    private String businessUnit;
    @Column(name = "DISCONTINUE", nullable = false, length = 1)
    private String discontinue;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "CHANGE_EVENT", length = 7)
    private Date changeEvent;
    @Transient
    private long riMasterPk;

    public RiSampLevelHist() {
        this.riSampLevelHistId = new RiSampLevelHistId();
    }

    public RiSampLevelHistId getRiSampLevelHistId() {
        return riSampLevelHistId;
    }

    public void setRiSampLevelHistId(RiSampLevelHistId riSampLevelHistId) {
        this.riSampLevelHistId = riSampLevelHistId;
        this.setBusinessUnit(riSampLevelHistId.getBusinessUnit());
        this.setCurrLvlRev(riSampLevelHistId.getCurrLvlRev());
        this.setPlanCode(riSampLevelHistId.getPlanCode());
        this.setRiMasterPk(riSampLevelHistId.getRiMasterPk());
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
        this.riSampLevelHistId.setPlanCode(planCode);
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

    public Long getCurrLvlRev() {
        return currLvlRev;
    }

    public void setCurrLvlRev(Long currLvlRev) {
        this.currLvlRev = currLvlRev;
        this.riSampLevelHistId.setCurrLvlRev(currLvlRev);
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.riSampLevelHistId.setBusinessUnit(businessUnit);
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

    public long getRiMasterPk() {
        return riMasterPk;
    }

    public void setRiMasterPk(long riMasterPk) {
        this.riMasterPk = riMasterPk;
        this.riSampLevelHistId.setRiMasterPk(riMasterPk);
    }
    
    
}
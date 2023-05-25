// LINT_TAG 909E39DD7B23B194EA91F6AF1338E6BE10281B22576BDD3F00E3AE247FDF5984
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

/**
 *
 * @author Dhaivat
 */
public class IpSampLevel extends DomainBase{

    private IpSampLevelId ipSampLevelId;
    private String planCode;
    private String currLevel;
    private String prevLevel;
    private String changeDirection;
    private String changeId;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date changeDate;
    private String changeSource;
    private String changeReason;
    private long currLvlRev;
    private String useAsSamp;
    private String rStatus;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date ncStartDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date ipStartDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date scrStartDate;
    private String businessUnit;
    private String discontinue;
    private Date changeEvent;
    private long ipMasterPk;

    public IpSampLevel() {
        this.ipSampLevelId = new IpSampLevelId();
    }

    public IpSampLevelId getIpSampLevelId() {
        return ipSampLevelId;
    }

    public void setIpSampLevelId(IpSampLevelId ipSampLevelId) {
        this.ipSampLevelId = ipSampLevelId;
        this.planCode = ipSampLevelId.getPlanCode();
        this.businessUnit = ipSampLevelId.getBusinessUnit();
        this.ipMasterPk = ipSampLevelId.getIpMasterPk();
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
        this.ipSampLevelId.setPlanCode(planCode);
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
        this.ipSampLevelId.setBusinessUnit(businessUnit);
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
        this.ipSampLevelId.setIpMasterPk(ipMasterPk);
    }
    
    
}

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

public class IpSampLevelHist extends DomainBase{

    private IpSampLevelHistId ipSampLevelHistId;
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
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date changeEvent;
    private long ipMasterPk;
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

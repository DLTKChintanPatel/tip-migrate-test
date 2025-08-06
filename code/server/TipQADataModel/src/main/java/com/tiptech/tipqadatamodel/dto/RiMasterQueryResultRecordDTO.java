// LINT_TAG 5B5A9622132BD4059E35A803014476E43ACBE69C07CE8AB9331000F0C2D12E5D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class RiMasterQueryResultRecordDTO extends RiMaster {
    private String partCriticalityCode;
    private String planCode;
    private String currLevel;
    private String prevLevel;
    private String changeDirection;
    private String changeId;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date changeDateSample;
    private String changeSource;
    private String changeReason;
    private Long currLvlRev;
    private String useAsSamp;
    private String discontinue;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date changeEvent;
    private Long skipLotHistRevision;
    
    public RiMasterQueryResultRecordDTO(Object[] element, boolean isSamplingFieldFilled) {
        this.partNumber = (String)element[0];
        this.partRevision = (String)element[1];
        this.supplier = (String)element[2];
        this.manufacturer = (String)element[3];
        this.useAsSkipLot = (String)element[4];
        this.lotsSkipped = element[5] != null? ((Number)element[5]).longValue(): null;
        this.skipFrequency = element[6] != null? ((Number)element[6]).longValue(): null;
        this.lastSkipDate = (Date)element[7];
        this.lastSkipSn = element[8] != null? ((Number)element[8]).longValue(): null;
        this.lastInspection = (Date)element[9];
        this.overrideDays = element[10] != null? ((Number)element[10]).longValue(): null;
        this.qualLotsReq = element[11] != null? ((Number)element[11]).longValue(): null;
        this.qualLotsCompl = element[12] != null? ((Number)element[12]).longValue(): null;
        this.qualDays = element[13] != null? ((Number)element[13]).longValue(): null;
        this.useAsFirstRcpt = (String)element[14];
        this.firstDate = (Date)element[15];
        this.forceFOnNextR = (String)element[16];
        this.changeDate = (Date)element[17];
        this.RStatus = (String)element[18];
        this.businessUnit = (String)element[19];
        this.skipWhoMod = (String)element[20];
        this.skipDateMod = (Date)element[21];
        this.skipRev = element[22] != null? ((Number)element[22]).longValue(): null;
        this.frstRcptWhoMod = (String)element[23];
        this.frstRcptDateMod = (Date)element[24];
        this.frstRcptRev = element[25] != null? ((Number)element[25]).longValue(): null;   
        this.allowSkipLotTmpl = (String)element[26];
        this.skipChngReason = (String)element[27];
        this.partFamily = (String)element[28];
        this.siteCode = (String)element[29];
        this.riMasterPk = ((Number) element[30]).longValue();
        this.partCriticalityCode = (String)element[31];
        this.skipLotHistRevision = element[32] != null? ((Number)element[32]).longValue(): null;
        if(isSamplingFieldFilled){
//            this.planCode = (String)element[32];
//            this.currLevel = (String)element[33];
//            this.prevLevel = (String)element[34];
//            this.changeDirection = (String)element[35];
//            this.changeId = (String)element[36];
//            this.changeDateSample = (Date)element[37];
//            this.changeSource = (String)element[38];
//            this.changeReason = (String)element[39];
//            this.currLvlRev = element[40] != null? ((Number)element[40]).longValue(): null; 
//            this.useAsSamp = (String)element[41];
//            this.discontinue = (String)element[42];
//            this.changeEvent = (Date)element[43];
        }
        this.isFirstReceiptModified = false;
        this.isSkipLotModified = false;
        this.isSamplingModified = false;
    }

    public String getPartCriticalityCode() {
        return partCriticalityCode;
    }

    public void setPartCriticalityCode(String partCriticalityCode) {
        this.partCriticalityCode = partCriticalityCode;
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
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

    public Date getChangeDateSample() {
        return changeDateSample;
    }

    public void setChangeDateSample(Date changeDateSample) {
        this.changeDateSample = changeDateSample;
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
    }

    public String getUseAsSamp() {
        return useAsSamp;
    }

    public void setUseAsSamp(String useAsSamp) {
        this.useAsSamp = useAsSamp;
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

    public Long getSkipLotHistRevision() {
        return skipLotHistRevision;
    }

    public void setSkipLotHistRevision(Long skipLotHistRevision) {
        this.skipLotHistRevision = skipLotHistRevision;
    }

    @Override
    public String toString() {
        return "RiMasterQueryResultRecordDTO{" + "partCriticalityCode=" + partCriticalityCode + ", planCode=" + planCode + ", currLevel=" + currLevel + ", prevLevel=" + prevLevel + ", changeDirection=" + changeDirection + ", changeId=" + changeId + ", changeDateSample=" + changeDateSample + ", changeSource=" + changeSource + ", changeReason=" + changeReason + ", currLvlRev=" + currLvlRev + ", useAsSamp=" + useAsSamp + ", discontinue=" + discontinue + ", changeEvent=" + changeEvent + ", skipLotHistRevision=" + skipLotHistRevision + '}';
    }
    
    
    
    
}

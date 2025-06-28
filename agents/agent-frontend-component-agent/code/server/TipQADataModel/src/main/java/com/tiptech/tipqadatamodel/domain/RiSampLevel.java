// LINT_TAG 8EFBDCA4C03F9F79AA9DB49C3975B65AF8CDDDB32C1020CB23A81DC47C459A62
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import org.springframework.beans.BeanUtils;

import java.io.Serializable;
import java.util.Date;

/**
 *
 * @author Paul
 */
public class RiSampLevel implements Serializable {
    private RiSampLevelId riSampLevelId;
    private String planCode;
    private String currLevel;
    private String prevLevel;
    private String changeDirection;
    private String changeId;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date changeDate;
    private String changeSource;
    private String changeReason;
    private Long currLvlRev;
    private String useAsSamp;
    private String rStatus;
    private String businessUnit;
    private String discontinue;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date changeEvent;
    private long riMasterPk;
    //Non Db Field
    private String riSampleType;
    private String isEdited;
    protected String partRevision;

    public RiSampLevel() {
        this.riSampLevelId = new RiSampLevelId();
    }

    public RiSampLevel(RiSampLevel riSampLevel, String partRevision) {
        this.riSampLevelId = new RiSampLevelId();
        BeanUtils.copyProperties(riSampLevel, this);
        this.partRevision = partRevision;
    }

    public RiSampLevelId getRiSampLevelId() {
        return riSampLevelId;
    }

    public void setRiSampLevelId(RiSampLevelId riSampLevelId) {
        this.riSampLevelId = riSampLevelId;
        this.setBusinessUnit(riSampLevelId.getBusinessUnit());
        this.setRiMasterPk(riSampLevelId.getRiMasterPk());
        this.setPlanCode(riSampLevelId.getPlanCode());
    }

    public String getPlanCode() {
        return planCode;
    }

    public void setPlanCode(String planCode) {
        this.planCode = planCode;
        this.riSampLevelId.setPlanCode(planCode);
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
        this.riSampLevelId.setBusinessUnit(businessUnit);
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
        this.riSampLevelId.setRiMasterPk(riMasterPk);
    }
    
    public String getRiSampleType() {
        return riSampleType;
    }

    public void setRiSampleType(String riSampleType) {
        this.riSampleType = riSampleType;
    }

    public String getIsEdited() {
        return isEdited;
    }

    public void setIsEdited(String isEdited) {
        this.isEdited = isEdited;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }
}

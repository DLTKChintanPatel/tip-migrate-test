// LINT_TAG A20191ECFC468D6088E1DB611836DDEACB2F3A6922D23C82FC4E0558AA70CE96
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class IpMasterRelationQueryDTO extends BaseRequestDTO {
    private String partNumber;
    private String operationCode;
    private String currLevel;
    private String prevLevel;
    private String changeDirection;
    private String changeId;
    private String changeSource;
    private String changeReason;
    private Long currentLevelRevision;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateRevisedFrom;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateRevisedTo;
    private String discontinue;
    private String useAsSamp;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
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

    public String getChangeSource() {
        return changeSource;
    }

    public void setChangeSource(String changeSource) {
        this.changeSource = changeSource;
    }

    public Long getCurrentLevelRevision() {
        return currentLevelRevision;
    }

    public void setCurrentLevelRevision(Long currentLevelRevision) {
        this.currentLevelRevision = currentLevelRevision;
    }

    public Date getDateRevisedFrom() {
        return dateRevisedFrom;
    }

    public void setDateRevisedFrom(Date dateRevisedFrom) {
        this.dateRevisedFrom = dateRevisedFrom;
    }

    public Date getDateRevisedTo() {
        return dateRevisedTo;
    }

    public void setDateRevisedTo(Date dateRevisedTo) {
        this.dateRevisedTo = dateRevisedTo;
    }

    public String getChangeReason() {
        return changeReason;
    }

    public void setChangeReason(String changeReason) {
        this.changeReason = changeReason;
    }

    public String getDiscontinue() {
        return discontinue;
    }

    public void setDiscontinue(String discontinue) {
        this.discontinue = discontinue;
    }

    public String getUseAsSamp() {
        return useAsSamp;
    }

    public void setUseAsSamp(String useAsSamp) {
        this.useAsSamp = useAsSamp;
    }
}

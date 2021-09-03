// LINT_TAG 2550BF89B963562EAE107A90839AFCB241F470EF70A008C66F0B22A0DAF7E8A0
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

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
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date changeDateFrom;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date changeDateTo;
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

    public Date getChangeDateFrom() {
        return changeDateFrom;
    }

    public void setChangeDateFrom(Date changeDateFrom) {
        this.changeDateFrom = changeDateFrom;
    }

    public Date getChangeDateTo() {
        return changeDateTo;
    }

    public void setChangeDateTo(Date changeDateTo) {
        this.changeDateTo = changeDateTo;
    }
}

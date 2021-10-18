// LINT_TAG 3160864A03B7CD1041A016F7E46D4CC7A5A102C549C925AFD9C7369E58B9A657

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

public class CmListEscalationRequestDTO extends BaseRequestDTO{
    private String cmNumber;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date nextEscDate;
    private List<String> selectedCMStatus;
    private List<String> selectedCMType;

    public String getCmNumber() {
        return cmNumber;
    }

    public void setCmNumber(String cmNumber) {
        this.cmNumber = cmNumber;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public List<String> getSelectedCMStatus() {
        return selectedCMStatus;
    }

    public void setSelectedCMStatus(List<String> selectedCMStatus) {
        this.selectedCMStatus = selectedCMStatus;
    }

    public List<String> getSelectedCMType() {
        return selectedCMType;
    }

    public void setSelectedCMType(List<String> selectedCMType) {
        this.selectedCMType = selectedCMType;
    }
}

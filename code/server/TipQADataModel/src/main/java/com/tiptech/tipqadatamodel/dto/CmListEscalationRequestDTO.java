// LINT_TAG 725D33CC321DD683B0E4CFD17028B1CA5FF35BB53D31FFCF45230F6C7B3867E1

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

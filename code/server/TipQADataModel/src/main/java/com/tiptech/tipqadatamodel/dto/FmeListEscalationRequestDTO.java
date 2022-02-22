// LINT_TAG 816C370C80841932FBC886702CE5E8080BEA30D1C75B65264391613A2FA46F11

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

public class FmeListEscalationRequestDTO extends BaseRequestDTO{
    private String fmeNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private List<String> selectedFMEStatus;
    private List<String> selectedFMEType;

    public String getFmeNumber() {
        return fmeNumber;
    }

    public void setFmeNumber(String fmeNumber) {
        this.fmeNumber = fmeNumber;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public List<String> getSelectedFMEStatus() {
        return selectedFMEStatus;
    }

    public void setSelectedFMEStatus(List<String> selectedFMEStatus) {
        this.selectedFMEStatus = selectedFMEStatus;
    }

    public List<String> getSelectedFMEType() {
        return selectedFMEType;
    }

    public void setSelectedFMEType(List<String> selectedFMEType) {
        this.selectedFMEType = selectedFMEType;
    }

}

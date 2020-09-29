// LINT_TAG 2E7409B016AE35CB52D881A127405A62B2C5302D4484CCD77B70C3011C69AF90

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

public class ApqListEscalationRequestDTO extends BaseRequestDTO{
    private String apqNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private List<String> selectedAPQStatus;
    private List<String> selectedAPQType;

    public String getApqNumber() {
        return apqNumber;
    }

    public void setApqNumber(String apqNumber) {
        this.apqNumber = apqNumber;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public List<String> getSelectedAPQStatus() {
        return selectedAPQStatus;
    }

    public void setSelectedAPQStatus(List<String> selectedAPQStatus) {
        this.selectedAPQStatus = selectedAPQStatus;
    }

    public List<String> getSelectedAPQType() {
        return selectedAPQType;
    }

    public void setSelectedAPQType(List<String> selectedAPQType) {
        this.selectedAPQType = selectedAPQType;
    }
    
}

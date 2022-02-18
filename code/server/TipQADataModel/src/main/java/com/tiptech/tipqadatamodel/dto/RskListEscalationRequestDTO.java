// LINT_TAG 65FA429C9D987AD7B1CDF25C457A570095C92D37C16CB9339BC21888DA4C2C19

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

public class RskListEscalationRequestDTO extends BaseRequestDTO{
    private String rskNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private List<String> selectedRSKStatus;
    private List<String> selectedRSKType;

    public String getRskNumber() {
        return rskNumber;
    }

    public void setRskNumber(String rskNumber) {
        this.rskNumber = rskNumber;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public List<String> getSelectedRSKStatus() {
        return selectedRSKStatus;
    }

    public void setSelectedRSKStatus(List<String> selectedRSKStatus) {
        this.selectedRSKStatus = selectedRSKStatus;
    }

    public List<String> getSelectedRSKType() {
        return selectedRSKType;
    }

    public void setSelectedRSKType(List<String> selectedRSKType) {
        this.selectedRSKType = selectedRSKType;
    }

}

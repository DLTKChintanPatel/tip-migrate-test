// LINT_TAG A1987157168AD04EA5CF7CFCD926AB8ED6AF7658F506B39A85EEAF00D5CBE5E1

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

public class SaveFmeEscalationDataRequestDTO extends BaseRequestDTO{
    private FmeRecord fmeRecord;
    private List<String> fmeType;
    private String fmeNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private List<String> selectedStatus;

    public FmeRecord getFmeRecord() {
        return fmeRecord;
    }

    public void setFmeRecord(FmeRecord fmeRecord) {
        this.fmeRecord = fmeRecord;
    }

    public List<String> getFmeType() {
        return fmeType;
    }

    public void setFmeType(List<String> fmeType) {
        this.fmeType = fmeType;
    }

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

    public List<String> getSelectedStatus() {
        return selectedStatus;
    }

    public void setSelectedStatus(List<String> selectedStatus) {
        this.selectedStatus = selectedStatus;
    }
}

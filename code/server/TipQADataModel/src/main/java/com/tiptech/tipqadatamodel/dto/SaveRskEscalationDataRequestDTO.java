// LINT_TAG DFF2E3D0A581FBCF588162BB3A3E5FA59605E4756E198E85AC4E5444B3E888B1

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

public class SaveRskEscalationDataRequestDTO extends BaseRequestDTO{
    private RskRecord rskRecord;
    private List<String> rskType;
    private String rskNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date nextEscDate;
    private List<String> selectedStatus;

    public RskRecord getRskRecord() {
        return rskRecord;
    }

    public void setRskRecord(RskRecord rskRecord) {
        this.rskRecord = rskRecord;
    }

    public List<String> getRskType() {
        return rskType;
    }

    public void setRskType(List<String> rskType) {
        this.rskType = rskType;
    }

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

    public List<String> getSelectedStatus() {
        return selectedStatus;
    }

    public void setSelectedStatus(List<String> selectedStatus) {
        this.selectedStatus = selectedStatus;
    }
}

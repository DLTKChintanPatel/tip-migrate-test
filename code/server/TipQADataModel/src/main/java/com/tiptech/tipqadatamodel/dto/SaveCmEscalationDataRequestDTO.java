// LINT_TAG 70135510E6D1C6E51C4DFBBC5536CC71CC8AEFD9A3132A8A608792FA134D2090

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

public class SaveCmEscalationDataRequestDTO extends BaseRequestDTO{
    private CmRecord cmRecord;
    private List<String> cmType;
    private String cmNumber;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date nextEscDate;
    private List<String> selectedStatus;

    public CmRecord getCmRecord() {
        return cmRecord;
    }

    public void setCmRecord(CmRecord cmRecord) {
        this.cmRecord = cmRecord;
    }

    public List<String> getCmType() {
        return cmType;
    }

    public void setCmType(List<String> cmType) {
        this.cmType = cmType;
    }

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

    public List<String> getSelectedStatus() {
        return selectedStatus;
    }

    public void setSelectedStatus(List<String> selectedStatus) {
        this.selectedStatus = selectedStatus;
    }
}

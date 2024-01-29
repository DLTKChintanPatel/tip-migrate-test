// LINT_TAG 97C4E3CFC7F395A24C71F0EAA027DF58E4C5E9B67CAC5328B1FD5A509EF5632C
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class LabelCheckOutToolNum extends DomainBase {
    private long labelCheckOutToolNumId;
    private String businessUnit;
    private String toolNum;
    private Date calDueDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateGenerated;

    public long getLabelCheckOutToolNumId() {
        return labelCheckOutToolNumId;
    }

    public void setLabelCheckOutToolNumId(long labelCheckOutToolNumId) {
        this.labelCheckOutToolNumId = labelCheckOutToolNumId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public Date getDateGenerated() {
        return dateGenerated;
    }

    public void setDateGenerated(Date dateGenerated) {
        this.dateGenerated = dateGenerated;
    }
}
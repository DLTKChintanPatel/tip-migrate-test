// LINT_TAG A6888E5F1C65FFB761977AAEAA2683C3B3AD208FAED096C50354B15A9312ABF5
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class GtMasterReportToolsStatusDTO {

    private String gtStatusCode;
    private String revisedBy;
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date dateRevised;
    private String toolCriticalityCode;
    private String toolLimitationCode;
    private String locationCode;
    private String recalcCalDueTransOut;
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date recalcCalStatusDate;
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date dueDate;
    private Long priority;

    public GtMasterReportToolsStatusDTO() {
    }

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getToolCriticalityCode() {
        return toolCriticalityCode;
    }

    public void setToolCriticalityCode(String toolCriticalityCode) {
        this.toolCriticalityCode = toolCriticalityCode;
    }

    public String getToolLimitationCode() {
        return toolLimitationCode;
    }

    public void setToolLimitationCode(String toolLimitationCode) {
        this.toolLimitationCode = toolLimitationCode;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getRecalcCalDueTransOut() {
        return recalcCalDueTransOut;
    }

    public void setRecalcCalDueTransOut(String recalcCalDueTransOut) {
        this.recalcCalDueTransOut = recalcCalDueTransOut;
    }

    public Date getRecalcCalStatusDate() {
        return recalcCalStatusDate;
    }

    public void setRecalcCalStatusDate(Date recalcCalStatusDate) {
        this.recalcCalStatusDate = recalcCalStatusDate;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public Long getPriority() {
        return priority;
    }

    public void setPriority(Long priority) {
        this.priority = priority;
    }
}

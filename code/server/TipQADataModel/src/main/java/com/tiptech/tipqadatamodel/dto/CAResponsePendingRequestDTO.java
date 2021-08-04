// LINT_TAG 55146AF2C238646E5B288F9C2A18A640C930150A514D9E6EB30179691A78F0F7
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

public class CAResponsePendingRequestDTO {
    private Correct correct;
    private List<String> caType;
    private List<String> caStatus;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateCreatedFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCreatedTo;
    private boolean showSqlQuery;
    private boolean isIsReportTypePDF;
    private  boolean reportOptionResponse;

    public boolean isReportOptionResponse() {
        return reportOptionResponse;
    }

    public void setReportOptionResponse(boolean reportOptionResponse) {
        this.reportOptionResponse = reportOptionResponse;
    }

    public Correct getCorrect() {
        return correct;
    }

    public void setCorrect(Correct correct) {
        this.correct = correct;
    }

    public List<String> getCaType() {
        return caType;
    }

    public void setCaType(List<String> caType) {
        this.caType = caType;
    }

    public List<String> getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(List<String> caStatus) {
        this.caStatus = caStatus;
    }

    public Date getDateCreatedFrom() {
        return dateCreatedFrom;
    }

    public void setDateCreatedFrom(Date dateCreatedFrom) {
        this.dateCreatedFrom = dateCreatedFrom;
    }

    public Date getDateCreatedTo() {
        return dateCreatedTo;
    }

    public void setDateCreatedTo(Date dateCreatedTo) {
        this.dateCreatedTo = dateCreatedTo;
    }

    public boolean isShowSqlQuery() {
        return showSqlQuery;
    }

    public void setShowSqlQuery(boolean showSqlQuery) {
        this.showSqlQuery = showSqlQuery;
    }

    public boolean isIsReportTypePDF() {
        return isIsReportTypePDF;
    }

    public void setIsReportTypePDF(boolean isReportTypePDF) {
        isIsReportTypePDF = isReportTypePDF;
    }
}

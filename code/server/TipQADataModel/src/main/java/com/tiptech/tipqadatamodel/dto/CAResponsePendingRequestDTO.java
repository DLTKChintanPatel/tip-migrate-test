// LINT_TAG 44F18C2C38C75704C8E7E54E725D759CA2DE629D4768DDC2F5E96F6FA29A9748
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Correct;

import java.util.Date;
import java.util.List;

public class CAResponsePendingRequestDTO {
    private Correct correct;
    private List<String> caType;
    private List<String> caStatus;
    private Date dateCreatedFrom;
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

// LINT_TAG 67D7E4F804C64A91DEA8B07D29C9686097DB829D3CE72E1C811ABC280E0DECA9
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class GtCalStdUsedReport {
    private Long gtsn;
    private String stdToolNum;
    private String businessUnitDesc;
    private Date dateUsed;
    private Date lastCalDate;
    private Date calDueDate;
    private String recordedBy;
    private Date dateRecorded;

    public GtCalStdUsedReport(Object[] element) {
        this.gtsn = element[0] != null ? ((Number)element[0]).longValue() : 0;
        this.stdToolNum = (String) element[1];
        this.businessUnitDesc = (String) element[2];
        this.dateUsed = (Date) element[3];
        this.lastCalDate = (Date) element[4];
        this.calDueDate = (Date) element[5];
        this.recordedBy = (String) element[6];
        this.dateRecorded = (Date) element[7];
    }

    public Long getGtsn() {
        return gtsn;
    }

    public void setGtsn(Long gtsn) {
        this.gtsn = gtsn;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public Date getLastCalDate() {
        return lastCalDate;
    }

    public void setLastCalDate(Date lastCalDate) {
        this.lastCalDate = lastCalDate;
    }

    public String getStdToolNum() {
        return stdToolNum;
    }

    public void setStdToolNum(String stdToolNum) {
        this.stdToolNum = stdToolNum;
    }

    public String getBusinessUnitDesc() {
        return businessUnitDesc;
    }

    public void setBusinessUnitDesc(String businessUnitDesc) {
        this.businessUnitDesc = businessUnitDesc;
    }

    public Date getDateUsed() {
        return dateUsed;
    }

    public void setDateUsed(Date dateUsed) {
        this.dateUsed = dateUsed;
    }

    public String getRecordedBy() {
        return recordedBy;
    }

    public void setRecordedBy(String recordedBy) {
        this.recordedBy = recordedBy;
    }

    public Date getDateRecorded() {
        return dateRecorded;
    }

    public void setDateRecorded(Date dateRecorded) {
        this.dateRecorded = dateRecorded;
    }
}

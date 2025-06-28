// LINT_TAG 5CF8B44B098A3BC1BB388B10873D79093A1EECB0FE355093F04DC16CEBA7FEF1
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class ApqTrackingReportResultDTO {
    private String apqPn;
    private String partDesc;
    private String apqNumber;
    private String apqStatus;
    private String owner;
    private String apqPnDesc;
    private String scheduleStatus;
    private Date dueDate;
    private Date apqExtension;

    public ApqTrackingReportResultDTO() {}

    public ApqTrackingReportResultDTO(Object[] item) {
        int i = 0;
        this.apqNumber = (String) item[i++];
        this.apqStatus = (String) item[i++];
        this.owner = (String) item[i++];
        this.dueDate = (item[i] == null) ? null: (Date) item[i];
        ++i;
        this.apqExtension = (item[i] == null) ? null: (Date) item[i];
        ++i;
        this.apqPn = (String) item[i++];
        this.partDesc = (String) item[i++];
        this.scheduleStatus = (String) item[i++];
    }

    public String getApqPn() {
        return apqPn;
    }

    public void setApqPn(String apqPn) {
        this.apqPn = apqPn;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getApqNumber() {
        return apqNumber;
    }

    public void setApqNumber(String apqNumber) {
        this.apqNumber = apqNumber;
    }

    public String getApqStatus() {
        return apqStatus;
    }

    public void setApqStatus(String apqStatus) {
        this.apqStatus = apqStatus;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getApqPnDesc() {
        return apqPnDesc;
    }

    public void setApqPnDesc(String apqPnDesc) {
        this.apqPnDesc = apqPnDesc;
    }

    public String getScheduleStatus() {
        return scheduleStatus;
    }

    public void setScheduleStatus(String scheduleStatus) {
        this.scheduleStatus = scheduleStatus;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public Date getApqExtension() {
        return apqExtension;
    }

    public void setApqExtension(Date apqExtension) {
        this.apqExtension = apqExtension;
    }
}

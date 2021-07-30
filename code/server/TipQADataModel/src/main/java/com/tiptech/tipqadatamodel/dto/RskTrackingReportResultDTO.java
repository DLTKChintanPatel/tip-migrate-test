// LINT_TAG 5CF8B44B098A3BC1BB388B10873D79093A1EECB0FE355093F04DC16CEBA7FEF1
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class RskTrackingReportResultDTO {
    private String rskPn;
    private String partDesc;
    private String rskNumber;
    private String rskStatus;
    private String owner;
    private String rskPnDesc;
    private String scheduleStatus;
    private Date dueDate;
    private Date rskExtension;

    public RskTrackingReportResultDTO() {}

    public RskTrackingReportResultDTO(Object[] item) {
        int i = 0;
        this.rskNumber = (String) item[i++];
        this.rskStatus = (String) item[i++];
        this.owner = (String) item[i++];
        this.dueDate = (item[i] == null) ? null: (Date) item[i];
        ++i;
        this.rskExtension = (item[i] == null) ? null: (Date) item[i];
        ++i;
        this.rskPn = (String) item[i++];
        this.partDesc = (String) item[i++];
        this.scheduleStatus = (String) item[i++];
    }

    public String getRskPn() {
        return rskPn;
    }

    public void setRskPn(String rskPn) {
        this.rskPn = rskPn;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getRskNumber() {
        return rskNumber;
    }

    public void setRskNumber(String rskNumber) {
        this.rskNumber = rskNumber;
    }

    public String getRskStatus() {
        return rskStatus;
    }

    public void setRskStatus(String rskStatus) {
        this.rskStatus = rskStatus;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getRskPnDesc() {
        return rskPnDesc;
    }

    public void setRskPnDesc(String rskPnDesc) {
        this.rskPnDesc = rskPnDesc;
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

    public Date getRskExtension() {
        return rskExtension;
    }

    public void setRskExtension(Date rskExtension) {
        this.rskExtension = rskExtension;
    }
}

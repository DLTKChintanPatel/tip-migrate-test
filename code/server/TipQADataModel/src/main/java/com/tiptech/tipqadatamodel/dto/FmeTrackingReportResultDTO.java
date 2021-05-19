// LINT_TAG 54F35FB28735954423D912199E6122D813A6E3EB83F1D5D077A64B8FF9E147C6
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class FmeTrackingReportResultDTO {
    private String fmePn;
    private String partDesc;
    private String fmeNumber;
    private String fmeStatus;
    private String owner;
    private String fmePnDesc;
    private String scheduleStatus;
    private Date dueDate;
    private Date fmeExtension;

    public FmeTrackingReportResultDTO() {}

    public FmeTrackingReportResultDTO(Object[] item) {
        int i = 0;
        this.fmeNumber = (String) item[i++];
        this.fmeStatus = (String) item[i++];
        this.owner = (String) item[i++];
        this.dueDate = (item[i] == null) ? null: (Date) item[i];
        ++i;
        this.fmeExtension = (item[i] == null) ? null: (Date) item[i];
        ++i;
        this.fmePn = (String) item[i++];
        this.partDesc = (String) item[i++];
        this.scheduleStatus = (String) item[i++];
    }

    public String getFmePn() {
        return fmePn;
    }

    public void setFmePn(String fmePn) {
        this.fmePn = fmePn;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getFmeNumber() {
        return fmeNumber;
    }

    public void setFmeNumber(String fmeNumber) {
        this.fmeNumber = fmeNumber;
    }

    public String getFmeStatus() {
        return fmeStatus;
    }

    public void setFmeStatus(String fmeStatus) {
        this.fmeStatus = fmeStatus;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getFmePnDesc() {
        return fmePnDesc;
    }

    public void setFmePnDesc(String fmePnDesc) {
        this.fmePnDesc = fmePnDesc;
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

    public Date getFmeExtension() {
        return fmeExtension;
    }

    public void setFmeExtension(Date fmeExtension) {
        this.fmeExtension = fmeExtension;
    }
}

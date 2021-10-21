// LINT_TAG 9E034BE6F7AB7F98ECA83EE54C109461875352501FC028E041DC268704C1E2CF
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class CmTrackingReportResultDTO {
    private String cmNumber;
    private String cmStatus;
    private String cmNumberByCmStatus;
    private String owner;
    private String cmPn;
    private Date dueDate;
    private String changeClassification;
    private String changePriority;
    private String cmSummary;


    public CmTrackingReportResultDTO(Object[] item) {
        int i = 0;
        this.cmNumber = (String) item[i++] ;
        this.cmStatus = (String) item[i++];
        this.cmNumberByCmStatus = this.cmNumber + " / " + this.cmStatus;
        this.owner = (String) item[i++];
        this.cmPn = (String) item[i++];
        this.dueDate = (item[i] == null) ? null: (Date) item[i];
        ++i;
        this.changeClassification = (String) item[i++];
        this.changePriority = (String) item[i++];
        this.cmSummary = (String) item[i++];
    }

    public String getCmNumber() {
        return cmNumber;
    }

    public void setCmNumber(String cmNumber) {
        this.cmNumber = cmNumber;
    }

    public String getCmStatus() {
        return cmStatus;
    }

    public void setCmStatus(String cmStatus) {
        this.cmStatus = cmStatus;
    }

    public String getCmNumberByCmStatus() {
        return cmNumberByCmStatus;
    }

    public void setCmNumberByCmStatus(String cmNumberByCmStatus) {
        this.cmNumberByCmStatus = cmNumberByCmStatus;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getCmPn() {
        return cmPn;
    }

    public void setCmPn(String cmPn) {
        this.cmPn = cmPn;
    }

    public Date getDueDate() {
        return dueDate;
    }

    public void setDueDate(Date dueDate) {
        this.dueDate = dueDate;
    }

    public String getChangeClassification() {
        return changeClassification;
    }

    public void setChangeClassification(String changeClassification) {
        this.changeClassification = changeClassification;
    }

    public String getChangePriority() {
        return changePriority;
    }

    public void setChangePriority(String changePriority) {
        this.changePriority = changePriority;
    }

    public String getCmSummary() {
        return cmSummary;
    }

    public void setCmSummary(String cmSummary) {
        this.cmSummary = cmSummary;
    }
}

// LINT_TAG 6D9953F2DFA3F9D121E13C311AD2966D980A85F2CC9DD64E825C50713CAD33AE
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class GtPmHistoryNotGroupByDateListDTO{
    private String groupByValue1;
    private String groupByValue2;
    private Date dateLastMaintained;
    private Date dateStarted;
    private Date dateCompleted;
    private Date dateNextMaintenanceDue;
    private String startEmployee;
    private String finishEmployee;
    private String pmType;
    private String frequency;
    private String interval;
    private String status;
    private String ncNumber;

    public String getGroupByValue1() {
        return groupByValue1;
    }

    public void setGroupByValue1(String groupByValue1) {
        this.groupByValue1 = groupByValue1;
    }

    public String getGroupByValue2() {
        return groupByValue2;
    }

    public void setGroupByValue2(String groupByValue2) {
        this.groupByValue2 = groupByValue2;
    }

    public Date getDateLastMaintained() {
        return dateLastMaintained;
    }

    public void setDateLastMaintained(Date dateLastMaintained) {
        this.dateLastMaintained = dateLastMaintained;
    }

    public Date getDateStarted() {
        return dateStarted;
    }

    public void setDateStarted(Date dateStarted) {
        this.dateStarted = dateStarted;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public Date getDateNextMaintenanceDue() {
        return dateNextMaintenanceDue;
    }

    public void setDateNextMaintenanceDue(Date dateNextMaintenanceDue) {
        this.dateNextMaintenanceDue = dateNextMaintenanceDue;
    }

    public String getStartEmployee() {
        return startEmployee;
    }

    public void setStartEmployee(String startEmployee) {
        this.startEmployee = startEmployee;
    }

    public String getFinishEmployee() {
        return finishEmployee;
    }

    public void setFinishEmployee(String finishEmployee) {
        this.finishEmployee = finishEmployee;
    }

    public String getPmType() {
        return pmType;
    }

    public void setPmType(String pmType) {
        this.pmType = pmType;
    }

    public String getFrequency() {
        return frequency;
    }

    public void setFrequency(String frequency) {
        this.frequency = frequency;
    }

    public String getInterval() {
        return interval;
    }

    public void setInterval(String interval) {
        this.interval = interval;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }
}

// LINT_TAG 55101D7B16BB1B7E8B688F855C83ECC3F50168B0248A299C58300CBBE5CFD0F3
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class GtPmHistoryGroupByDateListDTO{
    private String groupByValue1;
    private String groupByValue2;
    private String assetNum;
    private Date dateLastMaintained;
    private Date dateStarted;
    private Date dateCompleted;
    private Date dateNextMaintenanceDue;
    private String startEmployee;
    private String finishEmployee;
    private String pmType;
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
    
    public String getAssetNum() {
        return assetNum;
    }

    public void setAssetNum(String assetNum) {
        this.assetNum = assetNum;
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

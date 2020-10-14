// LINT_TAG CB5AEA12E7AEFEA6A70B82EC49940A6B823CA4FA5C1422E2070AE022BCE79ABE
package com.tiptech.tipqaservices.dto;

import java.util.Date;

public class SaveLabelDataProcessDTO {
    private String businessUnit;
    private Date currentDate;
    private Long noOfDaysToPurgeLog;
    private Date removeBeforeDate;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getCurrentDate() {
        return currentDate;
    }

    public void setCurrentDate(Date currentDate) {
        this.currentDate = currentDate;
    }

    public Long getNoOfDaysToPurgeLog() {
        return noOfDaysToPurgeLog;
    }

    public void setNoOfDaysToPurgeLog(Long noOfDaysToPurgeLog) {
        this.noOfDaysToPurgeLog = noOfDaysToPurgeLog;
    }

    public Date getRemoveBeforeDate() {
        return removeBeforeDate;
    }

    public void setRemoveBeforeDate(Date removeBeforeDate) {
        this.removeBeforeDate = removeBeforeDate;
    }
}

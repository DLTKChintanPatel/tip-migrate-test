// LINT_TAG 67D7E4F804C64A91DEA8B07D29C9686097DB829D3CE72E1C811ABC280E0DECA9
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class GtCalStdUsedReport {
    private Long gtsn;
    private Date calDueDate;
    private Date lastCalDate;
    private String stdToolNum;

    public GtCalStdUsedReport(Object[] element) {
        this.gtsn = element[0] != null ? ((Number)element[0]).longValue() : 0;
        this.stdToolNum = (String) element[1];
        this.calDueDate = (Date) element[2];
        this.lastCalDate = (Date) element[3];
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
}

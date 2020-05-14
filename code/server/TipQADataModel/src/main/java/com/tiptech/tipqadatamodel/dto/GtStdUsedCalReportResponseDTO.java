// LINT_TAG 803C0210F00B973E74A2266A90BDCD7BDC389DCDD38C7DD2D897247E8389B74E
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class GtStdUsedCalReportResponseDTO {
    private Long gtsn;
    private Date calDueDate;
    private Date lastCalDate;
    private String stdToolNum;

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

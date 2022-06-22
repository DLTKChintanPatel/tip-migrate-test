// LINT_TAG 9DF4516B490CCDE4A1633F9F6D255F411DABA93FE9A525E1F319788E7EDB97BD
package com.tiptech.tipqaservices.dto;

import java.util.Date;

public class UserIdAndClockoutTimeDTO {
    String userId;
    Date clockOutTime;

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public Date getClockOutTime() {
        return clockOutTime;
    }

    public void setClockOutTime(Date clockOutTime) {
        this.clockOutTime = clockOutTime;
    }
}

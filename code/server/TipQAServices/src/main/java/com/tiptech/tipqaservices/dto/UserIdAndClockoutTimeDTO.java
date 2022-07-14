// LINT_TAG 4BDCC081614D04B3E7B880B82F1BB286C9F4FEF76C762B7AB85D1B1745608F03
package com.tiptech.tipqaservices.dto;

import java.util.Date;

public class UserIdAndClockoutTimeDTO {
    String userId;
    Date clockOutTime;
    
    public UserIdAndClockoutTimeDTO() {
        
    }

    public UserIdAndClockoutTimeDTO(String userId, Date clockOutTime) {
        this.userId = userId;
        this.clockOutTime = clockOutTime;
    }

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

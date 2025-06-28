// LINT_TAG 7E2D6EFBC0AF9C1BA485677A4B826C3967B9B7AA6210487DF7485DEC972C82E5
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

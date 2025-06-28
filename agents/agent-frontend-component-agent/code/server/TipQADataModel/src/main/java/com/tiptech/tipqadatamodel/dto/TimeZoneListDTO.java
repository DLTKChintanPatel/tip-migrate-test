// LINT_TAG E67CBCED79D1EECFABDA2CF79D8F07B451C1E06B0970BB63E2DD8C841B7C98C6
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class TimeZoneListDTO extends BaseDTO {

    private List<TimeZoneInfo> timeZoneList;
    private String currentServerTimeZone;

    public List<TimeZoneInfo> getTimeZoneList() {
        return timeZoneList;
    }

    public void setTimeZoneList(List<TimeZoneInfo> timeZoneList) {
        this.timeZoneList = timeZoneList;
    }

    public String getCurrentServerTimeZone() {
        return currentServerTimeZone;
    }

    public void setCurrentServerTimeZone(String currentServerTimeZone) {
        this.currentServerTimeZone = currentServerTimeZone;
    }
}

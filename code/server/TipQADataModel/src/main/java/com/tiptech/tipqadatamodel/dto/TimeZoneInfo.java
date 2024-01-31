// LINT_TAG A1CC4F8C20F9B2915215CA247A32D933A76176614BEB0E4255AED87A7C1BCA89
package com.tiptech.tipqadatamodel.dto;

import java.util.Comparator;


public class TimeZoneInfo {
    private String zoneId;
    private String offset;
    private String label;

    public String getZoneId() {
        return zoneId;
    }

    public void setZoneId(String zoneId) {
        this.zoneId = zoneId;
    }

    public String getOffset() {
        return offset;
    }

    public void setOffset(String offset) {
        this.offset = offset;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public void generateLabel() {
        this.label = this.zoneId + " (" + this.offset + ")";
    }

    public static Comparator<TimeZoneInfo> timeZoneInfoComparator = (timeZoneInfo1, timeZoneInfo2) ->
        Comparator.comparing(TimeZoneInfo::getOffset)
                .compare(timeZoneInfo1, timeZoneInfo2);

}

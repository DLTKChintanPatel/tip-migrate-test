// LINT_TAG AC84D8AE55279BBCDD191D65DBFC373DC9B3210808A87DBEEA665AF037572EA5

package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class DeleteDayOfWeekRequestDTO {
    private long dow;
    private String businessUnit;

    public long getDow() {
        return dow;
    }

    public void setDow(long dow) {
        this.dow = dow;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}

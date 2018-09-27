// LINT_TAG 8B39BBAB3E1DB02BD217C03F800FCB94C6FD3A9FB81CE46ECA7302769F94D70C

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

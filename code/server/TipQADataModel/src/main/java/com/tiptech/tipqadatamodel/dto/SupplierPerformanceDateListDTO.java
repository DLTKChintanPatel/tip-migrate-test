// LINT_TAG 1039D457463CF27007D99FA3B47F3E13426F4BC4DFADE6D46BF4A4C3C3477BAA
package com.tiptech.tipqadatamodel.dto;

public class SupplierPerformanceDateListDTO {
    private String ratingMonth;
    private String ratingYear;

    public SupplierPerformanceDateListDTO() {
    }

    public SupplierPerformanceDateListDTO(String ratingMonth, String ratingYear) {
        this.ratingMonth = ratingMonth;
        this.ratingYear = ratingYear;
    }

    public String getRatingMonth() {
        return ratingMonth;
    }

    public void setRatingMonth(String ratingMonth) {
        this.ratingMonth = ratingMonth;
    }

    public String getRatingYear() {
        return ratingYear;
    }

    public void setRatingYear(String ratingYear) {
        this.ratingYear = ratingYear;
    }
}

// LINT_TAG 9F2C288F04D28B35C8BAC4830A0A8169F0E11CFDA23F028823C1BB60BFEC6176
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

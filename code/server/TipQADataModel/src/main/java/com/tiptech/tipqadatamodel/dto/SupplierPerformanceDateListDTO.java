// LINT_TAG C41B9A12794046C9828399727D442A87D5EFCD0AB50CEFF35E21E1FFEFE6BA2B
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

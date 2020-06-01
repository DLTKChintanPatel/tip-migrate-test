// LINT_TAG 932E1E28EE3A9DF9A616F556EF368A82CEF700DF9459E61818F75E4D51AA77D1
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

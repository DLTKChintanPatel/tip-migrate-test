// LINT_TAG 8BDEADB833BD1C8AA6B80F74219FB0E3CABBC84ED1B04BC5A63011B6A4756666
package com.tiptech.tipqaservices.dto;


public class CountryCodeQueryRequestDTO {
    private String countryCode;
    private String countryName;
    private String RStatus;

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public void setCountryName(String countryName) {
        this.countryName = countryName;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public String getCountryName() {
        return countryName;
    }

    public String getRStatus() {
        return RStatus;
    }
}

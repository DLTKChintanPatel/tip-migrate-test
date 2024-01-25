// LINT_TAG C5C2F2BFDA0120EF08E130CE421A245DF5F97512AFF0201EEBC3C6B15F58EFBA
package com.tiptech.tipqadatamodel.domain;

public class ExportLicensePartInfo {
    private boolean proprietary;
    private String countryCode;
    private boolean isCountryCodeRestricted;

    public boolean getProprietary() {
        return proprietary;
    }

    public void setProprietary(boolean proprietary) {
        this.proprietary = proprietary;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public boolean getIsCountryCodeRestricted() {
        return isCountryCodeRestricted;
    }

    public void setIsCountryCodeRestricted(boolean isCountryCodeRestricted) {
        this.isCountryCodeRestricted = isCountryCodeRestricted;
    }
}

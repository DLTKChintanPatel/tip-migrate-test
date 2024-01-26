// LINT_TAG 73AFE179BEE1BAA5B9E4FD0AA90C32230F12FD74F2334C5AB64A10B5915C2A46
/*
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class VendorContactDTO extends BaseDTO{

    private String useForReports;
    private String siteCode;
    private String vNumber;
    private String businessUnit;

    private String contact1;
    private String contact1Email;
    private String contact1Phone;
    private String contact2;
    private String contact2Email;
    private String contact2Phone;

    private String vQualFirst;
    private String vQualLast;
    private String vQualEmail;

    public VendorContactDTO() {
    }

    public String getUseForReports() {
        return useForReports;
    }

    public void setUseForReports(String useForReports) {
        this.useForReports = useForReports;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getvNumber() {
        return vNumber;
    }

    public void setvNumber(String vNumber) {
        this.vNumber = vNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getContact1() {
        return contact1;
    }

    public void setContact1(String contact1) {
        this.contact1 = contact1;
    }

    public String getContact1Email() {
        return contact1Email;
    }

    public void setContact1Email(String contact1Email) {
        this.contact1Email = contact1Email;
    }

    public String getContact1Phone() {
        return contact1Phone;
    }

    public void setContact1Phone(String contact1Phone) {
        this.contact1Phone = contact1Phone;
    }

    public String getContact2() {
        return contact2;
    }

    public void setContact2(String contact2) {
        this.contact2 = contact2;
    }

    public String getContact2Email() {
        return contact2Email;
    }

    public void setContact2Email(String contact2Email) {
        this.contact2Email = contact2Email;
    }

    public String getContact2Phone() {
        return contact2Phone;
    }

    public void setContact2Phone(String contact2Phone) {
        this.contact2Phone = contact2Phone;
    }

    public String getvQualFirst() {
        return vQualFirst;
    }

    public void setvQualFirst(String vQualFirst) {
        this.vQualFirst = vQualFirst;
    }

    public String getvQualLast() {
        return vQualLast;
    }

    public void setvQualLast(String vQualLast) {
        this.vQualLast = vQualLast;
    }

    public String getvQualEmail() {
        return vQualEmail;
    }

    public void setvQualEmail(String vQualEmail) {
        this.vQualEmail = vQualEmail;
    }

}

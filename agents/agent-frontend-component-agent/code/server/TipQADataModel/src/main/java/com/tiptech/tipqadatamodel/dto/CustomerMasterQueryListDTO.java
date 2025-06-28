// LINT_TAG 96361E6481B568E1F5CD38C969833477FAA724ECBBA8A9661C51B95814C30A02

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class CustomerMasterQueryListDTO {
    
    //GCustomer
    private long GCustomerPk;
    private String businessUnit;
    private String customerNumber;
    private String customerName;
    private String hostCustomerId;
    @JsonProperty("RStatus")
    private String RStatus;
    private String appliesToFracas;
    private Date dateLastLogin;
    private String issuingAgencyCode;
    private String enterpriseIdentifier;
    private String hostMrpType;
    private String hostOrganization;
    private Date hostLastImportDate;
    
    //GCustomerSites
    private long GCustomerSitesPk;
    private long siteId;
    private String address1;
    private String address2;
    private String address3;
    private String address4;
    private String city;
    private String state;
    private String county;
    private String province;
    private String country;
    private String postalCode;
    private String location;
    private String phoneNumber;
    private String faxNumber;
    private String emailAddress;
    private String hostAddressId;
    private String institution;
    private String useForComplaintReport;
    private String address5;
    private String address6;
    private String customerName2;

    public long getGCustomerPk() {
        return GCustomerPk;
    }

    public void setGCustomerPk(long GCustomerPk) {
        this.GCustomerPk = GCustomerPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getHostCustomerId() {
        return hostCustomerId;
    }

    public void setHostCustomerId(String hostCustomerId) {
        this.hostCustomerId = hostCustomerId;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getAppliesToFracas() {
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }

    public Date getDateLastLogin() {
        return dateLastLogin;
    }

    public void setDateLastLogin(Date dateLastLogin) {
        this.dateLastLogin = dateLastLogin;
    }

    public String getIssuingAgencyCode() {
        return issuingAgencyCode;
    }

    public void setIssuingAgencyCode(String issuingAgencyCode) {
        this.issuingAgencyCode = issuingAgencyCode;
    }

    public String getEnterpriseIdentifier() {
        return enterpriseIdentifier;
    }

    public void setEnterpriseIdentifier(String enterpriseIdentifier) {
        this.enterpriseIdentifier = enterpriseIdentifier;
    }

    public String getHostMrpType() {
        return hostMrpType;
    }

    public void setHostMrpType(String hostMrpType) {
        this.hostMrpType = hostMrpType;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    public long getGCustomerSitesPk() {
        return GCustomerSitesPk;
    }

    public void setGCustomerSitesPk(long GCustomerSitesPk) {
        this.GCustomerSitesPk = GCustomerSitesPk;
    }

    public long getSiteId() {
        return siteId;
    }

    public void setSiteId(long siteId) {
        this.siteId = siteId;
    }

    public String getAddress1() {
        return address1;
    }

    public void setAddress1(String address1) {
        this.address1 = address1;
    }

    public String getAddress2() {
        return address2;
    }

    public void setAddress2(String address2) {
        this.address2 = address2;
    }

    public String getAddress3() {
        return address3;
    }

    public void setAddress3(String address3) {
        this.address3 = address3;
    }

    public String getAddress4() {
        return address4;
    }

    public void setAddress4(String address4) {
        this.address4 = address4;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getCounty() {
        return county;
    }

    public void setCounty(String county) {
        this.county = county;
    }

    public String getProvince() {
        return province;
    }

    public void setProvince(String province) {
        this.province = province;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public String getPostalCode() {
        return postalCode;
    }

    public void setPostalCode(String postalCode) {
        this.postalCode = postalCode;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getFaxNumber() {
        return faxNumber;
    }

    public void setFaxNumber(String faxNumber) {
        this.faxNumber = faxNumber;
    }

    public String getEmailAddress() {
        return emailAddress;
    }

    public void setEmailAddress(String emailAddress) {
        this.emailAddress = emailAddress;
    }

    public String getHostAddressId() {
        return hostAddressId;
    }

    public void setHostAddressId(String hostAddressId) {
        this.hostAddressId = hostAddressId;
    }

    public String getInstitution() {
        return institution;
    }

    public void setInstitution(String institution) {
        this.institution = institution;
    }

    public String getUseForComplaintReport() {
        return useForComplaintReport;
    }

    public void setUseForComplaintReport(String useForComplaintReport) {
        this.useForComplaintReport = useForComplaintReport;
    }

    public String getAddress5() {
        return address5;
    }

    public void setAddress5(String address5) {
        this.address5 = address5;
    }

    public String getAddress6() {
        return address6;
    }

    public void setAddress6(String address6) {
        this.address6 = address6;
    }

    public String getCustomerName2() {
        return customerName2;
    }

    public void setCustomerName2(String customerName2) {
        this.customerName2 = customerName2;
    }
    
}

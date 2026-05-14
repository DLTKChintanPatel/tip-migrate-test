// LINT_TAG DB5C4CD13B0CA9F91874C1206F99985A72F9C2712482EA2AA8F55ECBC746D032
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import lombok.AllArgsConstructor;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@AllArgsConstructor
@Entity
@Table(name = "STG_CUSTOMER_SITES")
public class StgCustomerSites extends StgBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CUSTOMER_SITES_ID")
    private long customerSitesId;
    @Column(name = "CUSTOMER_NUMBER", nullable = false, length = 30)
    private String customerNumber;
    @Column(name = "HOST_ADDRESS_ID", nullable = false, length = 20)
    private String hostAddressId;
    @Column(name = "ADDRESS1", length = 240)
    private String address1;
    @Column(name = "ADDRESS2", length = 240)
    private String address2;
    @Column(name = "ADDRESS3", length = 240)
    private String address3;
    @Column(name = "ADDRESS4", length = 240)
    private String address4;
    @Column(name = "CITY", length = 60)
    private String city;
    @Column(name = "STATE", length = 60)
    private String state;
    @Column(name = "COUNTY", length = 60)
    private String county;
    @Column(name = "PROVINCE", length = 60)
    private String province;
    @Column(name = "COUNTRY", length = 60)
    private String country;
    @Column(name = "POSTAL_CODE", length = 60)
    private String postalCode;
    @Column(name = "LOCATION", length = 20)
    private String location;
    @Column(name = "PHONE_NUMBER", length = 25)
    private String phoneNumber;
    @Column(name = "FAX_NUMBER", length = 25)
    private String faxNumber;
    @Column(name = "EMAIL_ADDRESS", length = 240)
    private String emailAddress;
    @Column(name = "INSTITUTION", length = 40)
    private String institution;
    @Column(name = "USE_FOR_COMPLAINT_REPORT", nullable = false, length = 1)
    private String useForComplaintReport;
    @Column(name = "ADDRESS5", length = 240)
    private String address5;
    @Column(name = "ADDRESS6", length = 240)
    private String address6;
    @Column(name = "CUSTOMER_NAME_2", length = 80)
    private String customerName2;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", nullable = false, length = 8)
    private Date hostLastImportDate;

    public StgCustomerSites() {
    }

    public long getCustomerSitesId() {
        return customerSitesId;
    }

    public void setCustomerSitesId(long customerSitesId) {
        this.customerSitesId = customerSitesId;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getHostAddressId() {
        return hostAddressId;
    }

    public void setHostAddressId(String hostAddressId) {
        this.hostAddressId = hostAddressId;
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

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    @Override
    public String toString() {
        return "StgCustomerSites{" +
                "customerSitesId=" + customerSitesId +
                ", customerNumber='" + customerNumber + '\'' +
                ", hostAddressId='" + hostAddressId + '\'' +
                ", address1='" + address1 + '\'' +
                ", address2='" + address2 + '\'' +
                ", address3='" + address3 + '\'' +
                ", address4='" + address4 + '\'' +
                ", city='" + city + '\'' +
                ", state='" + state + '\'' +
                ", county='" + county + '\'' +
                ", province='" + province + '\'' +
                ", country='" + country + '\'' +
                ", postalCode='" + postalCode + '\'' +
                ", location='" + location + '\'' +
                ", phoneNumber='" + phoneNumber + '\'' +
                ", faxNumber='" + faxNumber + '\'' +
                ", emailAddress='" + emailAddress + '\'' +
                ", institution='" + institution + '\'' +
                ", useForComplaintReport='" + useForComplaintReport + '\'' +
                ", address5='" + address5 + '\'' +
                ", address6='" + address6 + '\'' +
                ", customerName2='" + customerName2 + '\'' +
                '}';
    }
}
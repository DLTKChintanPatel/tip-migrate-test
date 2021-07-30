// LINT_TAG 92C06A3C9338FFA67DE14B2F32F3ECE464984AB2F325F516DF0E255FA4900223
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author Dhaivat
 */
public class FindFormCustomerResponseDTO {
    private String customer;
    private String customerName;
    private String customerName2;
    private String city;
    private String state;
    private String country;
    private String hostAddressId;
    private String businessUnit;
    private String address1;
    private String address2;
    private String address3;
    private String address4;
    private String province;
    private String postalCode;
    private String phoneNumber;
    private String faxNumber;
    private String emailAddress;
    private String institution;
    private Long siteId;

    public FindFormCustomerResponseDTO(Object[] element) {
        this.customer = (String)element[0];
        this.customerName = (String)element[1];
        this.customerName2 = (String)element[2];
        this.city = (String)element[3];
        this.state = (String)element[4];
        this.country = (String)element[5];
        this.hostAddressId = (String)element[6];
        this.businessUnit = (String)element[7];
        this.address1 = (String)element[8];
        this.address2 = (String)element[9];
        this.address3 = (String)element[10];
        this.address4 = (String)element[11];
        this.province = (String)element[12];
        this.postalCode = (String)element[13];
        this.phoneNumber = (String)element[14];
        this.faxNumber = (String)element[15];
        this.emailAddress = (String)element[16];
        this.institution = (String)element[17];
        this.siteId = (element[18] != null ? ((BigDecimal) element[18]).longValue() : null);
    }


    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getCustomerName2() {
        return customerName2;
    }

    public void setCustomerName2(String customerName2) {
        this.customerName2 = customerName2;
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

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public String getHostAddressId() {
        return hostAddressId;
    }

    public void setHostAddressId(String hostAddressId) {
        this.hostAddressId = hostAddressId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
    
    public String getProvince() {
        return province;
    }

    public void setProvince(String province) {
        this.province = province;
    }

    public String getPostalCode() {
        return postalCode;
    }

    public void setPostalCode(String postalCode) {
        this.postalCode = postalCode;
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

    public Long getSiteId() {
        return siteId;
    }

    public void setSiteId(Long siteId) {
        this.siteId = siteId;
    }
}

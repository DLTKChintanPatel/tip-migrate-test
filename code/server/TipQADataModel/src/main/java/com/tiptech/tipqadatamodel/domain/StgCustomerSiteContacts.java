// LINT_TAG B6A1B0D8BAA1D53A31D6B923B76DE0D89C46833E88CDDEBFA22083FF94AD0D4E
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

@AllArgsConstructor
public class StgCustomerSiteContacts extends StgBase {
    private long customerSiteContactsId;
    private String customerNumber;
    private String hostAddressId;
    private String hostContactId;
    private String lastName;
    private String firstName;
    private String phoneNumber;
    private String faxNumber;
    private String emailAddress;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date hostLastImportDate;

    public StgCustomerSiteContacts() {
    }

    public long getCustomerSiteContactsId() {
        return customerSiteContactsId;
    }

    public void setCustomerSiteContactsId(long customerSiteContactsId) {
        this.customerSiteContactsId = customerSiteContactsId;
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

    public String getHostContactId() {
        return hostContactId;
    }

    public void setHostContactId(String hostContactId) {
        this.hostContactId = hostContactId;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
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

    public Date getHostLastImportDate() {
        return hostLastImportDate;
    }

    public void setHostLastImportDate(Date hostLastImportDate) {
        this.hostLastImportDate = hostLastImportDate;
    }

    @Override
    public String toString() {
        return "StgCustomerSiteContacts{" +
                "customerSiteContactsId=" + customerSiteContactsId +
                ", customerNumber='" + customerNumber + '\'' +
                ", hostAddressId='" + hostAddressId + '\'' +
                ", hostContactId='" + hostContactId + '\'' +
                ", lastName='" + lastName + '\'' +
                ", firstName='" + firstName + '\'' +
                ", phoneNumber='" + phoneNumber + '\'' +
                ", faxNumber='" + faxNumber + '\'' +
                ", emailAddress='" + emailAddress + '\'' +
                '}';
    }
}

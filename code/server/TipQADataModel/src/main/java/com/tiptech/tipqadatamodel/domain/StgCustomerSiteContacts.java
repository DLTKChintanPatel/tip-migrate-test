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
@Table(name = "STG_CUSTOMER_SITE_CONTACTS")
public class StgCustomerSiteContacts extends StgBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CUSTOMER_SITE_CONTACTS_ID")
    private long customerSiteContactsId;
    @Column(name = "CUSTOMER_NUMBER", nullable = false, length = 30)
    private String customerNumber;
    @Column(name = "HOST_ADDRESS_ID", nullable = false, length = 20)
    private String hostAddressId;
    @Column(name = "HOST_CONTACT_ID", nullable = false, length = 20)
    private String hostContactId;
    @Column(name = "LAST_NAME", nullable = false, length = 50)
    private String lastName;
    @Column(name = "FIRST_NAME", length = 40)
    private String firstName;
    @Column(name = "PHONE_NUMBER", length = 25)
    private String phoneNumber;
    @Column(name = "FAX_NUMBER", length = 25)
    private String faxNumber;
    @Column(name = "EMAIL_ADDRESS", length = 240)
    private String emailAddress;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "HOST_LAST_IMPORT_DATE", nullable = false, length = 8)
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
// LINT_TAG CD77E042CD5332D98D02F2C844B009F9466547F41AEE7C1D3E6D9BE867AEE44D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StgCustomerSites extends StgBase {
    private long customerSitesId;
    private String customerNumber;
    private String hostAddressId;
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
    private String institution;
    private String useForComplaintReport;
    private String address5;
    private String address6;
    private String customerName2;
}

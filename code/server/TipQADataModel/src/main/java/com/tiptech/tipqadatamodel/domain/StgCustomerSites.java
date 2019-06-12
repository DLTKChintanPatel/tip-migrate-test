// LINT_TAG 8FBF87C841113907824E7550779DD94E9500115B6287285FBEE49B0D61B06C27
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.sql.Clob;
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
    private String businessUnit;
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
    private String transType;
    private String rStatus;
    private String useForComplaintReport;
    private String address5;
    private String address6;
    private String customerName2;
    private Long errorCode;
    private Clob errorMsg;
}

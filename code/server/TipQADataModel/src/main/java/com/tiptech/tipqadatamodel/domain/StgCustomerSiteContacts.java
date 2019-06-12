// LINT_TAG 1DDF9824BDD9F9DAB74FD3F3C46BCE08E2C28E96B6877ACAEF36A04EDE568C35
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
public class StgCustomerSiteContacts extends StgBase {
    private long customerSiteContactsId;
    private String businessUnit;
    private String customerNumber;
    private String hostAddressId;
    private String hostContactId;
    private String lastName;
    private String firstName;
    private String phoneNumber;
    private String faxNumber;
    private String emailAddress;
    private String rStatus;
    private String transType;
    private Long errorCode;
    private Clob errorMsg;
}

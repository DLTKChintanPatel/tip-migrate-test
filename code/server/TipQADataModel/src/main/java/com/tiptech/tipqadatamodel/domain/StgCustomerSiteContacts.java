// LINT_TAG C286B2B5C5360476B5511090C393707FFE58A4C05D1891538B7EC36D3FA9135B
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
}

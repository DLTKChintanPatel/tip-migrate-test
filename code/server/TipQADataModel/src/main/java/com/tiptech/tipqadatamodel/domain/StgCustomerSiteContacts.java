// LINT_TAG 953110E57F138F2548DE30EB2A85CC72E516300A69608101D29FC8CF5ECA9440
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

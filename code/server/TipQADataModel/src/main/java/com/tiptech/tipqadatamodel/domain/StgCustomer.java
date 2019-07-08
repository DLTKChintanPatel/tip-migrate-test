// LINT_TAG 8E915F27F5AEBE462B5FC5D7D39B36628266E4C954ADC7B71C87973350A887ED
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StgCustomer extends StgMasterBase {
    private long customerId;
    private String customerNumber;
    private String customerName;
    private String hostCustomerId;
}

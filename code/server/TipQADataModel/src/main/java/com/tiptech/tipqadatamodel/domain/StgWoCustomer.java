// LINT_TAG F366D3CA6706D6446F56672CC7D1A3C143AD33EA64FF59C896D2CA36F9281ED7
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
public class StgWoCustomer extends StgMasterBase {
    private long workOrderCustomerId;
    private String workOrder;
    private String customerId;
}

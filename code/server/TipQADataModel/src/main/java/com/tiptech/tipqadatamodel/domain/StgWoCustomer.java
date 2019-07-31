// LINT_TAG 6197298A47C6D4FFCDB5909C7F55AD3DF78D015AB56B079493767204B5F43AF9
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

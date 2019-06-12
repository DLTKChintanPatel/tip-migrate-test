// LINT_TAG D177923E6946AC4645965AA945F20C87DD14A8880A8AC5B8D95C2786D9A8F3F2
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

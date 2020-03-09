// LINT_TAG 69EFFF894E80C10CA44062F4D672E20E01C898DA601BD10D2DF4A19FAC972FB9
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
public class StgOperation extends StgMasterBase {
    private long operationId;
    private String operationCode;
    private String departmentCode;
    private String operationDesc;
    private long departmentId;
    private long standardOperationId;
}

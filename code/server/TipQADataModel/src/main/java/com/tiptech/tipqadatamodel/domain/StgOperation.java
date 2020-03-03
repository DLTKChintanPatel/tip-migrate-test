// LINT_TAG 6922EDD91F6AF420501B89AB6307722BBE1FEEB0C756C12510FAA5D558CCE6DC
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

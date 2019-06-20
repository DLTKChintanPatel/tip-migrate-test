// LINT_TAG 6A7803B4D66C0F2520A47200D5C72B9EA5EE36661E3018709055D312DF8EFAF6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StgOperation extends StgBase {
    private long operationId;
    private long organizationId;
    private String operationCode;
    private String departmentCode;
    private Date lastUpdateDate;
    private String operationDesc;
    private long departmentId;
    private long standardOperationId;
}

// LINT_TAG 3192AF599A31922CF12A6D74BE212CF7F0AAF6961416717EF8F31142B72DB392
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
    private String operationCode;
    private String departmentCode;
    private String operationDesc;
    private long departmentId;
    private long standardOperationId;
    private String hostMrpType;
    private Date hostLastModifiedDate;
    private Date hostLastImportDate;
    private String hostOrganization;
}

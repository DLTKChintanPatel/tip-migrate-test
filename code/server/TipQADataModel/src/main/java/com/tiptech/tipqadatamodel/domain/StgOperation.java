// LINT_TAG 2792E0D74416CD03F7E6E04C2FA10F93A225BC17D763546D423DCE063318187A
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

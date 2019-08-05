// LINT_TAG BE20D030A18CB2350A759804946EBDEE8668220578306D4B6082105D30FFBE48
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
    private String organizationId;
    private String operationCode;
    private String departmentCode;
    private Date lastUpdateDate;
    private String operationDesc;
    private long departmentId;
    private long standardOperationId;
}

// LINT_TAG 79CBD13A154BA5461F8E082D726C5644362F31F1EAD8FBD7056FC944629DD699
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

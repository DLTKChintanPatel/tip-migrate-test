// LINT_TAG 28345F268CF83CE8F2BA8EAF363A4D834C07BBAEACA15002896C043102D3CB08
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
    private String whoModified;
    private Date dateModified;
}

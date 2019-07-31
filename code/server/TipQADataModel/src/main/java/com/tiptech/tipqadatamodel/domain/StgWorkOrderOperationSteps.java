// LINT_TAG B54F099C17BDA6294DC7B5AD18E174955F74F68B76FD822D4F539CF3D0F01E3D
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
public class StgWorkOrderOperationSteps extends StgBase {
    private long workOrderOperationStepsId;
    private long workOrderRouteHeaderId;
    private long stepOrder;
    private String stepOrderDesc;
    private String operationCode;
    private String workCenter;
    private String operationStatus;
    private String deptCode;
    private String reworkType;
    private String processCode;
    private String toolNum;
    private String priorityOverrideType;
    private String skillLevel;
    private String launchExternalType;
    private String operationRemarks;
    private String altOperation;
    private String operationDesc;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    private Date hostLastImportDate;
    private Long stepOrderSub;
}

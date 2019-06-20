// LINT_TAG 5AC2094A3EE3F15C73BA918A7630250E148DE74AEA31BF2ED4D3BB588D2D0C01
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
public class StgRouting extends StgMasterBase {

    private long routeCodeId;
    private String routeCode;
    private String operationCode;
    private String workOrder;
    private String mrpRouteRev;
    private String routeDesc;
    private String supersedePrev;
    private long stepOrder;
    private String operationDesc;
    private String operationRemarks;
    private String workCenter;
    private String operationStatus;
    private String deptCode;
    private String reworkType;
    private String processCode;
    private String toolNum;
    private String priorityOverrideType;
    private String skillLevel;
    private String launchExternalType;
    private String whoModified;
    private Date dateModified;
    private String stepOrderDesc;
    private String altOperation;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    
    private String typeRecord;
    private String routeReleased;
    private String routeType;
    private long routingSequenceId;
    private String alternate;
}

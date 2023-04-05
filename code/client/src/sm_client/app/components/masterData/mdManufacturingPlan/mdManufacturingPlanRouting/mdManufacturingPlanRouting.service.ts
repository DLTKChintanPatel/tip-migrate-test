// // LINT_TAG 1C720744DDE8F9ADDB9710123BAB012433B6F95178402AD986CD7A1EAF12D37B
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { GetRouteCodeByPlanRequestDTO } from '../../../../common/dataservice/dto/getRouteCodeByPlanRequestDTO.model';
import { MfgPlanApplyRoutingStepsRequestDTO } from '../../../../common/dataservice/dto/mfgPlanApplyRoutingStepsRequestDTO.model';
import { RoutingDataRequestDTO } from '../../../../common/dataservice/dto/routingDataRequestDTO.model';
import { RoutingListRequestDTO } from '../../../../common/dataservice/dto/routingListRequestDTO.model';
@Injectable({
    providedIn: 'root',
})
export class MdManufacturingPlanRoutingService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getManufacturingPlanRouteCode(params: GetRouteCodeByPlanRequestDTO) {
        return this.angularDataService.getManufacturingPlanRouteCode(params).pipe(map(response => response.body ));
    }

    getRoutingData(params: RoutingDataRequestDTO) {
        return this.angularDataService.getRoutingData(params).pipe(map(response => response.body ));
    }

    removeRoutingFromPlanForMfg(params: MfgPlanApplyRoutingStepsRequestDTO) {
        return this.angularDataService.removeRoutingFromPlanForMfg(params).pipe(map(response => response.body ));
    }

    addRouteToPlanForMfg(params: MfgPlanApplyRoutingStepsRequestDTO){
        return this.angularDataService.addRouteToPlanForMfg(params).pipe(map(response => response.body ));
    }

    getRoutingAuditList(params: RoutingListRequestDTO){
        return this.angularDataService.getRoutingAuditList(params).pipe(map(response => response.body ));
    }

    copyPlanRouteStepsForMfg(params: MfgPlanApplyRoutingStepsRequestDTO){
        return this.angularDataService.copyPlanRouteStepsForMfg(params).pipe(map(response => response.body ));
    }
    
}

export function getUserDecisionOnFromHostValue(scope, operationStepsToBeCopiedFrom, existingOperationSteps, messageDialogBoxService) {
    // let deferred = $.Deferred();

    let copyStepsAsHostObj = getDefaultCopySetpsAsHostObj();

    if (lodash.isEmpty(operationStepsToBeCopiedFrom) || !messageDialogBoxService) {
        // deferred.resolve(copyStepsAsHostObj);
        return Promise.resolve(copyStepsAsHostObj);
    }

    let nonMatchingStepsFromHost = hasAnyNonMatchingStepsFromHostToBeCopied(operationStepsToBeCopiedFrom, existingOperationSteps);

    copyStepsAsHostObj.nonMatchingStepsFromHost = nonMatchingStepsFromHost;

    if (!lodash.isEmpty(nonMatchingStepsFromHost)) {
        messageDialogBoxService.show(scope.getVariMessage("YOU_HAVE_SELECTED_HOST_STEP_RECORDS_TO_COPY_DO_YOU_WANT_TO_COPY_THEM_AS_HOST_RECORDS"), scope.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == scope.enums.MESSAGE_DIALOG_BOX.YES) {
                copyStepsAsHostObj.copyAsHostForNonMatchingStepsFromHost = "T";
                return Promise.resolve(copyStepsAsHostObj);
            } else {
                return Promise.resolve(copyStepsAsHostObj);
            }
        });
    } else {
        return Promise.resolve(copyStepsAsHostObj);
    }
}

function hasAnyNonMatchingStepsFromHostToBeCopied(operationStepsToBeCopiedFrom, existingOperationSteps) {
    if (lodash.isEmpty(existingOperationSteps)) {
        return operationStepsToBeCopiedFrom.filter(operationStep => operationStep.fromHost == "T");
    }

    let nonMatchingStepsFromHost:any[] = [];
    operationStepsToBeCopiedFrom.forEach(operationStep => {
        if (!existingOperationSteps.some(step => step.stepOrder == operationStep.stepOrder && step.stepOrderSub == operationStep.stepOrderSub)
            && operationStep.fromHost == "T") {
            nonMatchingStepsFromHost.push(operationStep);
        }
    });
    return nonMatchingStepsFromHost;
}

export function getDefaultCopySetpsAsHostObj() {
    return {
        "nonMatchingStepsFromHost":              [],
        "copyAsHostForNonMatchingStepsFromHost": "F"
    };
}
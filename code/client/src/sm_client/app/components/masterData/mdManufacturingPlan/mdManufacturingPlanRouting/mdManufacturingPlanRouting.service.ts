// // LINT_TAG 1C720744DDE8F9ADDB9710123BAB012433B6F95178402AD986CD7A1EAF12D37B
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { GetRouteCodeByPlanRequestDTO } from '../../../../common/dataservice/dto/getRouteCodeByPlanRequestDTO.model';
import { MfgPlanApplyRoutingStepsRequestDTO } from '../../../../common/dataservice/dto/mfgPlanApplyRoutingStepsRequestDTO.model';
import { RoutingDataRequestDTO } from '../../../../common/dataservice/dto/routingDataRequestDTO.model';
import { RoutingListRequestDTO } from '../../../../common/dataservice/dto/routingListRequestDTO.model';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { positiveIntegerValidation } from 'src/sm_client/app/utils/numberUtils';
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

    getHistoryRouteCodeColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn> = [ {
            "alignment": 'center',
            "dataField": 'routeCode',
            "caption":   lang["ROUTE_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'routeDesc',
            "caption":   lang["DESCRIPTION"]
        },
        {
            "alignment": 'center',
            "dataField": 'auditTrailRevision',  // TFS-2506384: Changed from routeRev to auditTrailRevision
            "caption":   lang["AUDIT_TRAIL_REVISION"]  // TFS-2506384: Changed from ROUTING_REVISION to AUDIT_TRAIL_REVISION
        },
        {
            "alignment": 'center',
            "dataField": 'routeReleased',
            "caption":   lang["ROUTING_RELEASED"]
        },
        {
            "alignment": 'center',
            "dataField": 'routingRevision',  // TFS-2506384: Changed from mrpRouteRev
            "caption":   lang["ROUTING_REVISION"]
        },
        {
            "alignment": 'center',
            "dataField": 'routeType',
            "caption":   lang["ROUTING_TYPE"]
        },
        {
            "alignment": 'center',
            "dataField": 'alternate',
            "caption":   lang["ALTERNATE"]
        },
        {
            "alignment": 'center',
            "dataField": 'hostOrganization',
            "caption":   lang["HOST_ORG"]
        },
        {
            "alignment": 'center',
            "dataField": 'routingSequenceId',
            "caption":   lang["ROUTE_SEQ_ID"]
        },
        {
            "alignment": 'center',
            "dataField": 'origRouteCode',
            "caption":   lang["ORIGINAL_ROUTE_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'supersedePrev',
            "caption":   lang["SUPERSEDE_PREVIOUS_REVISIONS"]
        },
        {
            "alignment": 'center',
            "dataField": 'ncnumber',
            "caption":   lang["NC_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'ncsn',
            "caption":   lang["NCSN"]
        },
        {
            "alignment": 'center',
            "dataField": 'ncLetter',
            "caption":   lang["NC_LETTER"]
        },
        {
            "alignment": 'center',
            "dataField": 'lineNumber',
            "caption":   lang["LINE_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang["REVISED_BY"]
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "caption":   lang["DATE_REVISED"]
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]
        },
        ];
        return columns;
    }

    getHistoryOpStepsColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn> = [ {
            "alignment":    'center',
            "dataField":    'stepOrder',
            "caption":      lang["STEP_ORDER"],
            "allowEditing": true,
            "dataType":     'number',
            "editorOptions": positiveIntegerValidation
        },
        {
            "alignment":    'center',
            "dataField":    'stepOrderDesc',
            "caption":      lang["STEP_ORDER_DESCRIPTION"],
            "allowEditing": true
        },
        {
            "alignment":    'center',
            "dataField":    'stepOrderSub',
            "caption":      lang["SUB_STEP_ORDER"],
            "allowEditing": true,
            "dataType":     'number',
            "editorOptions": positiveIntegerValidation
        },
        {
            "alignment":    'center',
            "dataField":    'operationCode',
            "caption":      lang["OPERATION_CODE"],
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'launchExternalType',
            "caption":      lang["OPERATION_METHOD"],
            "allowEditing": false
        },
        {
            "alignment":          'center',
            "dataField":          'opControlInspection',
            "caption":            lang["INSPECTION"],
            "dataType":           'boolean',
            "allowEditing":       false,
            "calculateCellValue": function (data) {
                let cellvalue = data.opControlInspection == 'T';
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'opControlManufacturing',
            "caption":            lang["MANUFACTURING"],
            "dataType":           'boolean',
            "allowEditing":       false,
            "calculateCellValue": function (data) {
                let cellvalue = data.opControlManufacturing == 'T';
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'opControlOsp',
            "caption":            lang["OSP"],
            "dataType":           'boolean',
            "allowEditing":       false,
            "calculateCellValue": function (data) {
                let cellvalue = data.opControlOsp == 'T';
                return cellvalue;
            },
        },
        {
            "alignment":    'center',
            "dataField":    'deptCode',
            "caption":      lang["DEPARTMENT_CODE"],
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'workCenter',
            "caption":      lang["WORK_CENTER"],
            "allowEditing": false
        },
        {
            "alignment":          'center',
            "dataField":          'reworkStep',
            "caption":            lang["REWORK_STEP"],
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                return (data.reworkStep == 'T');
            },
        },
        {
            "alignment":    'center',
            "dataField":    'reworkType',
            "caption":      lang["REWORK_TYPE"],
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'operationHours',
            "caption":      lang["OPERATION_HOURS"],
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'altOperation',
            "caption":      lang["ALTERNATE_OPERATION"],
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'priorityOverrideType',
            "caption":      lang["PRIORITY_OVERRIDE_TYPE"],
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'opcodeRevision',
            "caption":      lang["OPERATION_CODE_REVISION"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'fromHost',
            "caption":            lang["FROM_HOST"],
            "dataType":           'boolean',
            "allowEditing":       false,
            "cssClass":           'readonly',
            "calculateCellValue": function (data) {
                return (data.fromHost == 'T');
            },
        },
        {
            "alignment":    'center',
            "dataField":    'hostMrpType',
            "caption":      lang["HOST_MRP_TYPE"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'hostOrganization',
            "caption":      lang["HOST_ORG"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'hostLastImportDate',
            "caption":      lang["HOST_IMPORT_DATE"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'routeNumber',
            "caption":      lang["ROUTING_NUMBER"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'routingSequenceId',
            "caption":      lang["ROUTE_SEQ_ID"],
            "allowEditing": false
        },
        ];
        return columns;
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
        return messageDialogBoxService.show(scope.getVariMessage("YOU_HAVE_SELECTED_HOST_STEP_RECORDS_TO_COPY_DO_YOU_WANT_TO_COPY_THEM_AS_HOST_RECORDS"), scope.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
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
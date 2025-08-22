// LINT_TAG 9D0F1D317D0921A8E2F281FC9276CE2900A9BC0CC474EC2C59DD21FD57E8B664
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class OperationCodeListService {

    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    
    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'operationCodeListGrid1',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"]
            },
            {
				"id":	'operationCodeListGrid2',
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'operationCodeListGrid3',
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang["ROUTE_CODE"]
            },
            {
				"id":	'operationCodeListGrid4',
                "alignment":          'center',
                "dataField":          'appliesToRouting',
                "caption":            lang["APPLIES_TO_SN"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToRouting == 'T' || data.appliesToRouting == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'passFail',
                "caption":            lang["PASS_OR_FAILED_STATUS_USED"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.passFail == 'T' || data.passFail == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'warnOfOpenNc',
                "caption":            lang["WARN_OF_OPEN_NC"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.warnOfOpenNc == 'T' || data.warnOfOpenNc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowProWOpennc',
                "caption":            lang["ALLOW_PROCESS_WITH_OPEN_NC"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowProWOpennc == 'T' || data.allowProWOpennc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'operationOrder',
                "caption":   lang["DISPLAY_ORDER"]
            },
            {
                "alignment":          'center',
                "dataField":          'limitConfigAccess',
                "caption":            lang["LIMIT_ACCESS_TO_CONFIGURATION_RECORDS_USING_THIS_OPERATION_CODE"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.limitConfigAccess == 'T' || data.limitConfigAccess == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reqToolUsage',
                "caption":            lang["REQUIRE_TOOL_NUMBER_ENTRY"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reqToolUsage == 'T' || data.reqToolUsage == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'minToolsRequired',
                "caption":   lang["MINIMUM_NUMBER_OF_TOOL_REQUIRED"]
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            lang["APPLIES_TO_IP"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useAsDevhistRec',
                "caption":            lang["USE_AS_DEVICE_HISTORY_RECORD"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useAsDevhistRec == 'T' || data.useAsDevhistRec == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            lang["APPLIES_TO_NC"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToTc',
                "caption":            lang["APPLIES_TO_TRACEABLE_CONFIGURATION"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToTc == 'T' || data.appliesToTc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToMfg',
                "caption":            lang["APPLIES_TO_MFG"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToMfg == 'T' || data.appliesToMfg == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang["OPERATION_METHOD"]
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang["REVISION"]
            },
            {
                "alignment":          'center',
                "dataField":          'opControlFromHost',
                "caption":            lang["FROM_HOST"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlFromHost == 'T' || data.opControlFromHost == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang["INSPECTION"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang["MANUFACTURING"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang["OSP"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang["REWORK_STEP"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'customDataCaptureEnabled',
                "caption":            lang["CUSTOM_DATA_CAPTURE"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.customDataCaptureEnabled == 'T' || data.customDataCaptureEnabled == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useForFaiProcessing',
                "caption":            lang["USE_FOR_FAI_PROCESSING"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useForFaiProcessing == 'T' || data.useForFaiProcessing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reqSfeWitness',
                "caption":            lang["SFE_OP_WITNESS_REQUIRED"],
                "dataType":           'string',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reqSfeWitness ? data.reqSfeWitness : 'N');
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang["PLAN_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang["PLAN_REVISION"]
            },
            {
                "alignment":          'center',
                "dataField":          'commonOperation',
                "caption":            lang["COMMON_OPERATION"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.commonOperation == 'T' || data.commonOperation == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowProcessPreReleaseTcm',
                "caption":            lang["ALLOW_PROCESS_WITH_PRERELEASE_TCM_MATERIAL_ALLOCATION"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowProcessPreReleaseTcm == 'T' || data.allowProcessPreReleaseTcm == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'cloneAssociatedSpecInst',
                "caption":            lang["CLONE_ASSOCIATED_SPECIFIC_INSTRUCTIONS"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.cloneAssociatedSpecInst == 'T' || data.cloneAssociatedSpecInst == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang["WITNESS_APPROVAL_GROUP"]
            },
            {
                "alignment":          'center',
                "dataField":          'allowGroupOpCompletion',
                "caption":            lang["ALLOW_GROUP_OPERATION_COMPLETION"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowGroupOpCompletion == 'T' || data.allowGroupOpCompletion == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'inspectApprovalGrp',
                "caption":   lang["INSPECTION_APPROVAL_GROUP"]
            },
        ];
        return columns;
    }
    
}


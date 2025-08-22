// LINT_TAG 453E5CBD2D2F366BEFA7131C773D40300ABC05608BB7B8CD5886640FE856BDCE
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AddOperationCodeToPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/addOperationCodeToPlanRequestDTO.model';
import { CopyOperationCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/copyOperationCodeRequestDTO.model';
import { OperationCodeAuditTrailRequestDTO } from 'src/sm_client/app/common/dataservice/dto/operationCodeAuditTrailRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class OperationCodeService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    addOperationCodeToPlan(params : AddOperationCodeToPlanRequestDTO) {
        return this.angularDataService.addOperationCodeToPlan(params).pipe(map(response => response.body ));
    }

    getOperationCodeAuditTrail(params : OperationCodeAuditTrailRequestDTO) {
        return this.angularDataService.getOperationCodeAuditTrail(params).pipe(map(response => response.body ));
    }

    copyOperationCode(params : CopyOperationCodeRequestDTO) {
        return this.angularDataService.copyOperationCode(params).pipe(map(response => response.body ));
    }
    
    getSFEPwAdmin(params: pwAdminRequestDTO){
        return this.angularDataService.getSFEPwAdmin(params).pipe(map(response => response.body));
    }

    getAuditTrailListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'operationCodeGrid1',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"]
            },
            {
				"id":	'operationCodeGrid2',
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'operationCodeGrid3',
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang["ROUTE_CODE"]
            },
            {
				"id":	'operationCodeGrid4',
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
                "alignment": 'center',
                "dataField": 'customPopupRevision',
                "caption":   lang["CUSTOM_POPUP_REVISION"]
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
                "dataField":          'preventIfPriorIncomplete',
                "caption":            lang["PREVENT_PROCESSING_IF_PRIOR_OPERATIONS_ARE_INCOMPLETE"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventIfPriorIncomplete == 'T' || data.preventIfPriorIncomplete == true) ? true : false;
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
                "dataField":          'appliesToSpc',
                "caption":            lang["APPLIES_TO_SPC"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSpc == 'T' || data.appliesToSpc == true) ? true : false;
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
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang["DATE_MODIFIED"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["WHO_MODIFIED"]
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
                "dataField": 'witnessEmailTemplt',
                "caption":   lang["WITNESS_EMAIL_TEMPLATE"]
            },
            {
                "alignment": 'center',
                "dataField": 'inspectApprovalGrp',
                "caption":   lang["INSPECTION_APPROVAL_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'actionItemEmailTemplt',
                "caption":   lang["ACTION_ITEM_EMAIL_TEMPLATE"]
            },
            {
                "alignment": 'center',
                "dataField": 'alwProcOpenActionItem',
                "caption":   lang["ALLOW_PROCESS_WITH_OPEN_ACTION_ITEM"]
            }
        ];
        return columns;
    }

}

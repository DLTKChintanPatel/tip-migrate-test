// LINT_TAG 4466A78A8BCC0262CE155C23126946283AC88698C662F446C86C77E213A0B466
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
@Injectable({
    providedIn: 'root',
})
export class SpecificInstructionDetailsService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    getMemoText ( request ) {
        return this.angularDataService.getMemo( request ).pipe(map(response => response.body ));
    }

    updateRecordsToElementsRelation ( params ) {
        return this.angularDataService.updateRecordsToElementsRelation( params ).pipe(map(response => response.body ));
    }

    getAllCustomElements ( params ) {
        return this.angularDataService.getAllCustomElements( params ).pipe(map(response => response.body ));
    }

    getAuditTrailListGridColumns(lang : Map<string, string>) {
        let self = this;
        let columns: Array<TipGridColumn> = [
            {
				"id":	'specificInstructionDetailsGrid1',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"]
            },
            {
				"id":	'specificInstructionDetailsGrid2',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
				"id":	'specificInstructionDetailsGrid3',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"]
            },
            {
				"id":	'specificInstructionDetailsGrid4',
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["WORK_ORDER"]
            },
            {
				"id":	'specificInstructionDetailsGrid5',
                "alignment": 'center',
                "dataField": 'specInstOrder',
                "caption":   lang["DISPLAY_ORDER"]
            },
            {
				"id":	'specificInstructionDetailsGrid6',
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang["STEP_ORDER"]
            },
            {
				"id":	'specificInstructionDetailsGrid7',
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang["SUB_STEP_ORDER"]
            },
            {
				"id":	'specificInstructionDetailsGrid8',
                "alignment": 'center',
                "dataField": 'specInstRev',
                "caption":   lang["REVISION"]
            },
            {
				"id":	'specificInstructionDetailsGrid9',
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang["DATE_REVISED"]
            },
            {
				"id":	'specificInstructionDetailsGrid10',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
				"id":	'specificInstructionDetailsGrid11',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
        ];
        return columns;
    }

    getTimeLapseEventListColumns(lang: Map<string, string>, screenIsViewOnly: boolean) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'specificInstructionDetailsGrid12',
                "alignment":    'center',
                "dataField":    'label',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["SEGMENT_NAME"],
            },
            {
				"id":	'specificInstructionDetailsGrid13',
                "alignment":          'center',
                "dataField":          'elementType',
                "allowEditing":       false,
                "cssClass":           'readonly',
                "caption":            lang["SEGMENT_TYPE"],
                "calculateCellValue": function (data) {
                    let cellvalue = null;
                    if (data.elementType == 'datetime')
                        cellvalue = lang["DATE_AND_TIME"];
                    else if (data.elementType == 'timeLapseEvent')
                        cellvalue = lang["TIME_LAPSE_EVENT"];

                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'warnPriorToFailure',
                "caption":            lang["WARN_PRIOR_TO_FAILURE"],
                "cssClass":           'readonly',
                "allowEditing":       false,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.warnPriorToFailure == 'T' || data.warnPriorToFailure == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'warnMinutes',
                "dataType":           'number',
                "cssClass":           'readonly',
                "caption":            lang["WARN_MINUTES"],
                "allowEditing":       false,
                "calculateCellValue": function (data) {
                    let cellvalue = data.warnMinutes ? data.warnMinutes : null;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'minDuration',
                "dataType":           'number',
                "cssClass":           'readonly',
                "caption":            lang["MINIMUM_DURATION"],
                "allowEditing":       false,
                "calculateCellValue": function (data) {
                    let cellvalue = data.minDuration ? data.minDuration : null;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'maxDuration',
                "dataType":           'number',
                "cssClass":           'readonly',
                "caption":            lang["MAXIMUM_DURATION"],
                "allowEditing":       false,
                "calculateCellValue": function (data) {
                    let cellvalue = data.maxDuration ? data.maxDuration : null;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'operationCodeCollectionPk',
                "dataType":     'string',
                "allowEditing": !screenIsViewOnly,
                "caption":      lang["OPERATION_CODE_COLLECTION"],
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrder',
                "dataType":     'number',
                "allowEditing": !screenIsViewOnly,
                "caption":      lang["STEP_ORDER"]
            },
            {
                "alignment":    'center',
                "dataField":    'subStepOrder',
                "dataType":     'number',
                "allowEditing": !screenIsViewOnly,
                "caption":      lang["SUB_STEP_ORDER"]
            },
            {
                "alignment":    'center',
                "dataField":    'operationCodeEvaluated',
                "dataType":     'string',
                "cssClass":     'readonly',
                "caption":      lang["OPERATION_CODE_EVALUATED"],
                "allowEditing": false
            }
        ];
        return columns;
    }

    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        var str = "" + (date.getMonth() + 1);
        var pad = "00";
        var month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        var day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        var year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' +  year);
        return frmtDate;
    }

    getSpecificInstructionAuditTrail(params) {
        return this.angularDataService.getSpecificInstructionQueryResult(params).pipe(map(response => response.body ));
    }

    saveOrUpdateSpecificInstructionData(params) {
        return this.angularDataService.saveOrUpdateSpecificInstructionData(params).pipe(map(response => response.body ));
    }

    getSnSetup () {
        return this.angularDataService.getSnSetup().pipe(map(response => response.body ));
    }

    validateAssetNumberOrFamily(params) {
        return this.angularDataService.validateAssetNumberOrFamily(params).pipe(map(response => response.body ));
    }

}


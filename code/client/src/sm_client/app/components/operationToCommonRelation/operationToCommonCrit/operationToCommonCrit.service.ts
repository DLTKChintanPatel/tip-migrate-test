// LINT_TAG C94DCF172FC4D893FADA6552EA38C94545234B0C71B9B51095D8BE703A8F4C72
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {map} from "rxjs/operators";
import {OperationToCommonCriteriaRequestDTO} from "src/sm_client/app/common/dataservice/dto/OperationToCommonCriteriaRequestDTO.model";
import {OperationToCommonCriteriaListRequestDTO} from "src/sm_client/app/common/dataservice/dto/OperationToCommonCriteriaListRequestDTO.model";
import {OperationCodeRequestDTO} from "src/sm_client/app/common/dataservice/dto/operationCodeRequestDTO.model";
import {Injectable} from "@angular/core";
@Injectable({
    providedIn: 'root',
})
export class OperationToCommonCritService {
    constructor (public angularDataService: AngularDataService) {}

    getOperationToCommonCritListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn>  = [
            {
				"id":	'operationToCommonCritGrid1',
                "alignment":     'center',
                "dataField":     'criteriaCode',
                "caption":       lang["COMMON_CRITERIA_CODE"],
                "customizeText": (e) => e.value ? e.value.toString().toUpperCase() : null,
                "cellTemplate": "critCodeViewTemplate",
                "editCellTemplate": "criteCodeEditTemplate",
            },
            {
				"id":	'operationToCommonCritGrid2',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang["DESCRIPTION"],
                "cssClass":  'readonly'
            },
            {
				"id":	'operationToCommonCritGrid3',
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                "caption":      lang["DISPLAY_ORDER"],
                "allowEditing": true,
                "editCellTemplate": "criteCodeOrderEditTemplate",
            },
            {
				"id":	'operationToCommonCritGrid4',
                "alignment":    'center',
                "dataField":    'warehouse',
                "allowEditing": true,
                "caption":      lang["WAREHOUSE"],
                "cellTemplate": "warehouseViewTemplate",
                "editCellTemplate": "warehouseEditTemplate",
            },
            {
				"id":	'operationToCommonCritGrid5',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"],
                "cssClass":  'readonly'
            },
            {
				"id":	'operationToCommonCritGrid6',
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang["DATE_REVISED"],
                "dataType":  'date',
                "format":    'M/d/yyyy',
                "cssClass":  'readonly'
            },
            {
				"id":	'operationToCommonCritGrid7',
                "alignment": 'center',
                "dataField": 'originatingBusinessUnit',
                "caption":   lang["ORIGINATING_BUSINESS_UNIT"],
                "cssClass":  'readonly'
            },
            {
				"id":	'operationToCommonCritGrid8',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"],
                "cssClass":  'readonly'
            }
        ];
        return columns;
    }

    saveOperationToCommonCritData(params: OperationToCommonCriteriaRequestDTO) {
        return this.angularDataService.saveOrUpdateOperationToCommonCriteria(params).pipe(
            map(response => response.body)
        );
    }

    saveMultipleOperationToCommonCriteria(params: OperationToCommonCriteriaListRequestDTO) {
        return this.angularDataService.saveMultipleOperationToCommonCriteria(params).pipe(
            map(response => response.body)
        );
    }

    getOperationToCommonCriteriaList(params: OperationCodeRequestDTO) {
        return this.angularDataService.getOperationToCommonCriteriaList(params).pipe(
            map(response => response.body)
        );
    }

    deleteOperationToCommonCriteria(params: OperationToCommonCriteriaRequestDTO) {
        return this.angularDataService.deleteOperationToCommonCriteria(params).pipe(
            map(response => response.body)
        );
    }

}


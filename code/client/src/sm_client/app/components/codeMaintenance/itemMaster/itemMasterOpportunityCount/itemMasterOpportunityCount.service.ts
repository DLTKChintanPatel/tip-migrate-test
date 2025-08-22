'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {TipGridColumn, TipGridDropdownDTO} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {
    GetPnToOpeationRelListRequestDTO
} from "src/sm_client/app/common/dataservice/dto/getPnToOpeationRelListRequestDTO.model";
import {
    CreateOrUpdateOpportunityCountRequestDTO
} from "src/sm_client/app/common/dataservice/dto/createOrUpdateOpportunityCountRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ItemMasterOpportunityCountService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getOpportunityCountDataForItemMaster(params: GetPnToOpeationRelListRequestDTO) {
        return this.angularDataService.getOpportunityCountDataForItemMaster(params).pipe(
            map(response => response.body)
        );
    }

    saveOrUpdateOpportunityCount(params: CreateOrUpdateOpportunityCountRequestDTO) {
        return this.angularDataService.saveOrUpdateOpportunityCount(params).pipe(
            map(response => response.body)
        );
    }

    deleteOpportunityCount(params: CreateOrUpdateOpportunityCountRequestDTO) {
        return this.angularDataService.deleteOpportunityCount(params).pipe(
            map(response => response.body)
        );
    }

    getOpportunityCountListGridColumns(lang: Map<string, string>) {
        let trueFalseDropdownDataSource = this.getGridTrueFalseEmptyDataSource();
        let columns: Array<TipGridColumn> = [
            {
				"id":	'itemMasterOpportunityCountGrid1',
                "alignment": 'center',
                "dataField": 'operationCode',
                "allowEditing": false,
                "caption": lang['OPERATION_CODE'],
                "cellTemplate": "operationCodeViewTemplate",
                "editCellTemplate": "operationCodeEditTemplate"
            },
            {
				"id":	'itemMasterOpportunityCountGrid2',
                "alignment": 'center',
                "dataField": 'processCode',
                "allowEditing": false,
                "caption": lang['PROCESS_CODE'],
                "cellTemplate": "processCodeViewTemplate",
                "editCellTemplate": "processCodeEditTemplate"
            },
            {
				"id":	'itemMasterOpportunityCountGrid3',
                "alignment": 'center',
                "dataField": 'opportunityCount',
                "allowEditing": true,
                "caption": lang['OPPORTUNITY_COUNT'],
                "dataType": 'number',
            },
            {
				"id":	'itemMasterOpportunityCountGrid4',
                "alignment": 'center',
                "dataField": 'applyToDpm',
                "allowEditing": true,
                "caption": lang['USE_FOR_DPM_OPERATION_CALCULATION'],
                "width": 190,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": trueFalseDropdownDataSource
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr": 'value',
                    "displayExpr": 'key'
                }
            },
            {
                "alignment": 'center',
                "dataField": 'processDefault',
                "allowEditing": true,
                "caption": lang['AUTOFILL_PROCESS_CODE_FOR_NEW_IN_PROCESS_INSPECTION'],
                "width": 220,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": trueFalseDropdownDataSource
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr": 'value',
                    "displayExpr": 'key'
                }
            },
            {
                "alignment": 'center',
                "dataField": 'groupSize',
                "allowEditing": true,
                "caption": lang['CALCULATION_GROUP_SIZE'],
                "dataType": 'number',
            },
            {
                "alignment": 'center',
                "dataField": 'calcFrequency',
                "allowEditing": true,
                "caption": lang['CALCULATION_FREQUENCY'],
                "dataType": 'number',
            },
            {
                "alignment": 'center',
                "dataField": 'cpv',
                "allowEditing": true,
                "caption": lang['CONTROL_POINT_VALUE'],
                "dataType": 'number',
            },
            {
                "alignment": 'center',
                "dataField": 'emailTo',
                "allowEditing": true,
                "caption": lang['NOTIFICATION'],
                "cellTemplate": "emailToViewTemplate",
                "editCellTemplate": "emailToEditTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'lastCalcDate',
                "allowEditing": false,
                "caption": lang['LAST_CALCULATION'],
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "allowEditing": false,
                "caption": lang['REVISED_BY'],
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "allowEditing": false,
                "caption": lang['DATE_REVISED'],
                "dataType": "date",
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang['REVISION'],
                "allowEditing": false
            }
        ];
        return columns;
    }

    getGridTrueFalseEmptyDataSource() {
        let dropdownDataSource: TipGridDropdownDTO[] = [
            {"key": 'T', "value": 'T'},
            {"key": 'F', "value": 'F'},
            {"key": '', "value": ''}]
        return dropdownDataSource;
    }

}
// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';
import { TipGridDropdownDTO } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
@Injectable({
    providedIn: 'root',
})
export class NcTypeSetupApprovalGroupService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        // Use appropriate api call
        return this.angularDataService.ncApprovalGroupByNcTypeList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        // Use appropriate api call
        return this.angularDataService.createUpdateDeleteNcApproval(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        // Use appropriate api call
        return this.angularDataService.createUpdateDeleteNcApproval(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang, domain) {
        let trueFalseDropdownDataSource = this.getGridTrueFalseEmptyDataSource();
        // Populate with appropriate column configurations
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ncTypeSetupApprovalGroupGrid1',
                "alignment":    'center',
                "dataField":    'disposition',
                "allowEditing": true,
                "caption":      lang.DISPOSITION_CODE,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": domain.dispositionCodeList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'disCode',
                    "displayExpr": 'disCode'
                }
            },
            {
                "alignment":    'center',
                "dataField":    'asmntOrder',
                "allowEditing": true,
                "caption":      lang.ASSIGN_ORDER,
                "dataType":     'number',
            },
            {
                "alignment":        'center',
                "dataField":        'approvalGroup',
                "allowEditing":     true,
                "caption":          lang.APPROVAL_GROUP,
                "cellTemplate": "groupIdViewTemplate",
                "editCellTemplate": "groupIdEditTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'applyToWa',
                "allowEditing": true,
                "caption":      lang.APPLIES_TO_WA,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": trueFalseDropdownDataSource
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'value',
                    "displayExpr": 'key'
                }
            },
            {
                "alignment":    'center',
                "dataField":    'applyToPopup',
                "caption":      lang.APPLIES_TO_POPUP,
                "allowEditing": true,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": trueFalseDropdownDataSource
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'value',
                    "displayExpr": 'key'
                }
            },
            {
                "alignment":    'center',
                "dataField":    'minimumExtendedCost',
                "allowEditing": true,
                "caption":      lang.MINIMUM_EXTENDED_COST,
                "dataType":     'number'
            },
            {
                "alignment":    'center',
                "dataField":    'maximumExtendedCost',
                "allowEditing": true,
                "caption":      lang.MAXIMUM_EXTENDED_COST,
                "dataType":     'number'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "caption":      lang.DATE_MODIFIED,
                "dataType":     "datetime",
                "cssClass":     'readonly'
            },
            {
                "alignment":        'center',
                "dataField":        'locateCode',
                "allowEditing":     domain.ncType.enableApprovalRelation == "T",
                "caption":          lang.LOCATION_CODE,
                "cellTemplate": "locateCodeViewTemplate",
                "editCellTemplate": "locateCodeEditTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.WHO_MODIFIED,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getGridTrueFalseEmptyDataSource() {
        let dropdownDataSource: TipGridDropdownDTO[] =[
            { "key": 'T', "value": 'T' },
            { "key": 'F', "value": 'F' },
            { "key": '', "value": '' } ]
            return dropdownDataSource;
    }
} 

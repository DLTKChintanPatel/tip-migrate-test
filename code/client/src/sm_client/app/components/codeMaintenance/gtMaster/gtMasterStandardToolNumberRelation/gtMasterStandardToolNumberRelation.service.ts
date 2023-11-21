import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { TipGridColumn, TipGridDropdownDTO } from "../../../tipBasicComponents/grid/grid.types";
import { GtStdUsedRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtStdUsedRequestDTO.model";
import { GtStdUsedRequestListDTO } from "src/sm_client/app/common/dataservice/dto/gtStdUsedRequestListDTO.model";

@Injectable({
    providedIn: 'root'
})
export class GtMasterStandardToolNumberRelationService {
    constructor(private angularDataService: AngularDataService) {}

    getgtMasterStnToolRelation(params: GtStdUsedRequestDTO) {
        return this.angularDataService.getgtMasterStnToolRelation(params).pipe(
            map(res => res.body)
        );
    }

    saveAndUpdareGtStdUsed(params: GtStdUsedRequestListDTO) {
        return this.angularDataService.saveAndUpdareGtStdUsed(params).pipe(
            map(res => res.body)
        );
    }

    getListGridColumns(lang): TipGridColumn[] {
        let trueFalseDropdownDataSource = this.getGridTrueFalseEmptyDataSource();
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'stdToolNum',
                "caption":   lang.STANDARD_TOOL_NUMBER_WITH_PARENTHESIS,
                "cssClass":  "uppercase",
                "cellTemplate":     'stdToolNumViewTemplate',
                "editCellTemplate": 'stdToolNumEditTemplate',
                "validationRules" : [
                    {
                        "type":    'required',
                        "message": lang.ENTER_VALID_SUB_TOOL_NUMBER
                    }
                ]
            },
            {
                "alignment":    'center',
                "dataField":    'toolNumDesc',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'gtype',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOOL_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'stockRoom',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.STOCK_ROOM
            },
            {
                "alignment":    'center',
                "dataField":    'location',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment":    'center',
                "dataField":    'toolNum',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCalibration',
                "caption":   lang.APPLIES_TO_CALIBRATION,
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
                "alignment": 'center',
                "dataField": 'appliesToPm',
                "caption":   lang.APPLIES_TO_PM,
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
                "dataField":    'calDueDate',
                "cssClass":     'readonly',
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_NEXT_CALIBRATION_DUE
            },
            {
                "alignment":    'center',
                "dataField":    'gtStatusCode',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOOL_STATUS
            },
            {
                "alignment":    'center',
                "dataField":    'manufacturerSn',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.MANUFACTURER_SERIAL_NUMBER
            },
            // {
            //     "alignment":    'center',
            //     "dataField":    'category',
            //     "cssClass":     'readonly',
            //     "allowEditing": false,
            //     "caption":      lang.STOCK_ROOM_LOCATION
            // },
            {
                "alignment":    'center',
                "dataField":    'manufacturer',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.MANUFACTURER
            },
            // {
            //     "alignment":    'center',
            //     "dataField":    'manufacturerSn',
            //     "cssClass":     'readonly',
            //     "allowEditing": false,
            //     "caption":      lang.MANUFACTURER_SERIAL_NO
            // },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.PART_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.REVISED_BY
            },
            {
                "alignment":    'center',
                "dataField":    'statusCodeDate',
                "cssClass":     'readonly',
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_REVISED
            },
            {
                "alignment":    'center',
                "dataField":    'locationCode',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.LOCATION_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'custodian',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.CUSTODIAN
            },
            {
                "alignment":    'center',
                "dataField":    'owningOrganization',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.CUSTOMER
            },
            {
                "alignment":    'center',
                "dataField":    'owningDepartment',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.OWNING_DEPARTMENT
            },
            {
                "alignment":    'center',
                "dataField":    'owningContract',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.OWINING_CONTRACT
            },
            {
                "alignment":    'center',
                "dataField":    'locationCmnts',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.LOCATION_COMMENTS
            },
            {
                "alignment":    'center',
                "dataField":    'modelNum',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.MODEL_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'rangeNum',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.RANGE
            },
            {
                "alignment":    'center',
                "dataField":    'category',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.CATEGORY
            },
            {
                "alignment":    'center',
                "dataField":    'calUses',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.CALIBRATION_USES
            },
            {
                "alignment":    'center',
                "dataField":    'calIntOrExt',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.INTERNAL_OR_EXTERNAL
            },
            {
                "alignment":    'center',
                "dataField":    'recalcCalStatusDate',
                "cssClass":     'readonly',
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_STATUS_REVISED
            },
            {
                "alignment":    'center',
                "dataField":    'fixedAssetNumber',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.FIXED_ASSET_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'calStatus',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.CALIBRATION_STATUS
            },
            {
                "alignment":    'center',
                "dataField":    'useAsTstStation',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.USE_AS_TEST_STATION
            },
            {
                "alignment":    'center',
                "dataField":    'toolFamily',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOOL_FAMILY
            },
            {
                "alignment":    'center',
                "dataField":    'skillLevel',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.GT_MASTER_SKILL_LEVEL
            },
            {
                "alignment":    'center',
                "dataField":    'lastCalDate',
                "cssClass":     'readonly',
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang.DATE_LAST_CALIBRATED
            },
            {
                "alignment":    'center',
                "dataField":    'partRevision',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.PART_REVISION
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
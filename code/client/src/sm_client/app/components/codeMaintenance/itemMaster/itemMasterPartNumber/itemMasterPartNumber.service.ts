'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {ItemMasterRequestDTO} from "../../../../common/dataservice/dto/itemMasterRequestDTO.model";
import {MemoRequestDTO} from "../../../../common/dataservice/dto/memoRequestDTO.model";
import {CustomDataSaveRequestDTO} from "../../../../common/dataservice/dto/customDataSaveRequestDTO.model";
import {
    EnableCustomDataCaptureRequestDTO
} from "../../../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import {GetIntervalControlRequestDTO} from "../../../../common/dataservice/dto/getIntervalControlRequestDTO.model";
import {CustomElementGetRequestDTO} from "../../../../common/dataservice/dto/customElementGetRequestDTO.model";
import {CustomDataGetRequestDTO} from "../../../../common/dataservice/dto/customDataGetRequestDTO.model";
import {ValidatePartNumberRequestDTO} from "../../../../common/dataservice/dto/validatePartNumberRequestDTO.model";
import {
    SaveUpdateIntervalControlRequestDTO
} from "../../../../common/dataservice/dto/saveUpdateIntervalControlRequestDTO.model";
import {GetCommodityCodesRequestDTO} from "../../../../common/dataservice/dto/getCommodityCodesRequestDTO.model";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class ItemMasterPartNumberService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    validatePartNum(params: ValidatePartNumberRequestDTO) {
        return this.angularDataService.validatePartNum(params).pipe(
            map(response => response.body)
        );
    }

    getCommodityCode(params: GetCommodityCodesRequestDTO) {
        return this.angularDataService.getCommodityList(params);
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(
            map(response => response.body)
        );
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(
            map(response => response.body)
        );
    }

    saveImCustomElementData(params: CustomDataSaveRequestDTO) {
        return this.angularDataService.saveImCustomElementData(params).pipe(
            map(response => response.body)
        );
    }

    getSavedCustomElementDataForIm(params: CustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForItemMaster(params).pipe(
            map(response => response.body)
        );
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdateIntervalControl(params: SaveUpdateIntervalControlRequestDTO) {
        return this.angularDataService.saveUpdateIntervalControl(params).pipe(
            map(response => response.body)
        );
    }

    getIntervalControl(params: GetIntervalControlRequestDTO) {
        return this.angularDataService.getIntervalControl(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemoText(request).pipe(map(result => result.body));
    }

    getCurrentDBTime() {
        return this.angularDataService.getCurrentDBTime();
    }

    getIntervalControlListGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
       let controlTypeList = [
            { "value": 'Use', "label": lang['USE']},
            { "value": 'Hours', "label": lang['HOURS']}
        ];
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'controlType',
                "dataType": 'string',
                "allowEditing": true,
                "caption": lang['CONTROL_TYPE'],
                "lookup": {
                    "dataSource": controlTypeList,
                    "valueExpr": "value",
                    "displayExpr": "label"
                }
            },
            {
                "alignment": 'center',
                "dataField": 'interval',
                "allowEditing": true,
                "dataType": 'number',
                "caption": lang['INTERVAL']
            },
            {
                "alignment": 'center',
                "dataField": 'warnAt',
                "allowEditing": true,
                "dataType": 'number',
                "caption": lang['WARN_AT']
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimited',
                "allowEditing": true,
                "dataType": 'boolean',
                "caption": lang['LIFE_LIMITED'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.lifeLimited == 'T' || data.lifeLimited == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimit',
                "allowEditing": true,
                "dataType": 'number',
                "caption": lang['LIFE_LIMIT'],
                "cellTemplate": (container, options) => {
                    container.append(`${options.data.lifeLimit || options.data.lifeLimit == 0 ? options.data.lifeLimit : ''}`);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimitWarnAt',
                "allowEditing": true,
                "dataType": 'number',
                "caption": lang['LIFE_LIMIT_WARN_AT'],
                "cellTemplate": (container, options) => {
                    container.append(`${options.data.lifeLimitWarnAt || options.data.lifeLimitWarnAt == 0 ? options.data.lifeLimitWarnAt : ''}`);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'itemMasterRevision',
                "caption":   lang['ITEM_MASTER_REVISION'],
                "allowEditing": false
            }
        ];
        return columns;
    }
}

import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CriteriaBaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/criteriaBaseRequestDTO.model";
import { GetAQLListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { RiCriteriaReqToolListRequestDTO } from "src/sm_client/app/common/dataservice/dto/riCriteriaReqToolListRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class RiCommonCriteriaDetailService {
    constructor (private angularDataService: AngularDataService ) {}

    getRiCommCritHistory(request: CriteriaBaseRequestDTO) {
        return this.angularDataService.getRiCommCritHistory(request).pipe(map(response => response.body));
    }

    getCommCritDescriptionListsData() {
        return this.angularDataService.getCommCritDescriptionListsData().pipe(map(response => response.body));
    }

    getAqlSampleList(request: GetAQLListRequestDTO) {
        return this.angularDataService.getAqlSampleList(request).pipe(map(response => response.body));
    }

    getMemoText ( request: MemoRequestDTO ) {
        return this.angularDataService.getMemo( request ).pipe(map(response => response.body));
    }

    getMemoHistText ( request: MemoRequestDTO ) {
        return this.angularDataService.getMemoHistText( request ).pipe(map(response => response.body));
    }

    getRequiredToolsGridList(params: RiCriteriaReqToolListRequestDTO) {
        return this.angularDataService.getRiCriteriaReqToolList(params).pipe(map(response => response.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(response => response.body));
    }

    getInspectMachineFuncResponse(url: string, params: any) {
        return this.angularDataService.getInspectMachineFuncResponse(url, params);
    }

    getrequiredToolsGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang['ASSET_NUMBER_ASSET_FAMILY'],
                "editCellTemplate": "assetNameEditTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'assetType',
                "allowEditing": false,
                "caption":      lang['ASSET_TYPE'],
            } ];
        return columns;
    }

    getCustomDataCalcGridColumns(lang: Map<string, string>, retrievalMethods: { method: string, }[]): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang['IDENTIFIER']
            },
            {
                "alignment":    'center',
                "dataField":    'testName',
                "allowEditing": true,
                "caption":      lang['TEST_NAME'],
                "calculateCellValue": function (data) {
                    let cellvalue = data.testName.toUpperCase();
                    return cellvalue;
                },
            },
            {
                "alignment":    'center',
                "dataField":    'displayOrder',
                "allowEditing": true,
                "caption":      lang['DISPLAY_ORDER']
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang['FINAL'],
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData: any, value: boolean, currentRowData : any) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'valueDesc',
                "caption":   lang['VALUE_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": "retrievalMethod",
                "caption":   lang['RETRIEVAL_METHOD'],
                "lookup":    {
                    "dataSource":  retrievalMethods,
                    "valueExpr":   "method",
                    "displayExpr": "method"
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deviceId',
                "caption":   lang['DEVICE_ID']
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMin',
                "caption":   lang['TOLERANCE_MIN']
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMax',
                "caption":   lang['TOLERANCE_MAX']
            },
            {
                "alignment": 'center',
                "dataField": 'formula',
                "caption":   lang['FORMULA'],
                "minWidth":  300
            }
        ];
        return columns;
    }

}

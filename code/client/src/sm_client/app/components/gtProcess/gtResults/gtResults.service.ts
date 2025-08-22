import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetAssetStatusListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAssetStatusListRequestDTO.model";
import { GetAssetStatusListResponseDTO } from "src/sm_client/app/common/dataservice/dto/getAssetStatusListResponseDTO.model";
import { GtCalResultRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCalResultRequestDTO.model";
import { GtCalResultResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtCalResultResponseDTO.model";
import { GtProcCalibPmResultsRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtProcCalibPmResultsRequestDTO.model";
import { StandardToolUsedHistoryResponseDTO } from "src/sm_client/app/common/dataservice/dto/standardToolUsedHistoryResponseDTO.model";
import { StandardToolUsedResponseList } from "src/sm_client/app/common/dataservice/dto/standardToolUsedResponseList.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { SupplierNameResponseDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameResponseDTO.model";
import { dateToFrmtDate, dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";

@Injectable({
    providedIn: 'root',
})

export class GtResultsService {

    constructor(private angularDataService: AngularDataService) {

    }

    getSupplierName(params: SupplierNameRequestDTO): Observable<SupplierNameResponseDTO> {
        return this.angularDataService.getSupplierName(params)
            .pipe(map(response => response.body));
    }

    getGtStdToolsUsed(request: GtProcCalibPmResultsRequestDTO): Observable<StandardToolUsedResponseList> {
        return this.angularDataService.getGtStdToolsUsed(request)
            .pipe(map(response => response.body));
    }

    getGtCalResultList(request: GtCalResultRequestDTO): Observable<GtCalResultResponseDTO> {
        return this.angularDataService.getGtCalResultList(request)
            .pipe(map(response => response.body));
    }

    getGtStdToolsUsedHistoryList(request: GtProcCalibPmResultsRequestDTO): Observable<StandardToolUsedHistoryResponseDTO> {
        return this.angularDataService.getGtStdToolsUsedHistoryList(request)
            .pipe(map(response => response.body));
    }

    getMemoText(request: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(request)
            .pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
        {
            "alignment": 'center',
            "dataField": 'toolNum',
            "caption":   lang['ASSET_NUMBER'],
            "cellTemplate": "assetNumberViewTemplate",
            "editCellTemplate": "assetNumberEditTemplate",
        },
        {
            "alignment":    'center',
            "dataField":    'toolDesc',
            "caption":      lang['ASSET_NUMBER_DESC'],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'autoLoad',
            "caption":            lang['AUTO_LOADED'],
            "allowEditing":       false,
            "cssClass":           'readonly',
            "dataType":           "boolean",
            "calculateCellValue":( data ) => {
                let cellvalue: boolean = ( data.autoLoad == 'T' || data.autoLoad == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":    'center',
            "dataField":    'whoModified',
            "caption":      lang['RECORDED_BY'],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'dateModified',
            "caption":            lang['DATE_RECORDED'],
            "allowEditing":       false,
            "dataType":           'date',
            "calculateCellValue": (data) => dateToFrmtDateDetailed(data.dateModified),
            "cssClass":           'readonly'
        },
        ];
        return columns;
    }

    getAuditListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
        {
            "alignment": 'center',
            "dataField": 'toolNum',
            "caption":   lang['ASSET_NUMBER'],
        },
        {
            "alignment":    'center',
            "dataField":    'toolDesc',
            "caption":      lang['ASSET_NUMBER_DESC'],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'autoLoad',
            "caption":            lang['AUTO_LOADED'],
            "allowEditing":       false,
            "cssClass":           'readonly',
            "dataType":           "boolean",
            "calculateCellValue":( data ) => {
                let cellvalue: boolean = ( data.autoLoad == 'T' || data.autoLoad == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":    'center',
            "dataField":    'whoModified',
            "caption":      lang['RECORDED_BY'],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'dateModified',
            "caption":            lang['DATE_RECORDED'],
            "allowEditing":       false,
            "dataType":           'date',
            "calculateCellValue": (data) => dateToFrmtDateDetailed(data.dateModified),
            "cssClass":           'readonly'
        },
        ];
        return columns;
    }

    getMaintSchedulingListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [ {
            "alignment":    'center',
            "dataField":    'gtsn',
            "caption":      lang['SEQUENCE_NUMBER'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'pmType',
            "caption":      lang['PM_TYPE'],
            "allowEditing": false,
        },
        {
            "alignment":          'center',
            "dataField":          'lastPmDate',
            "caption":            lang['DATE_LAST_MAINTAINED'],
            "allowEditing":       false,
            "dataType":           'date',
            "calculateCellValue": data => dateToFrmtDate(data.lastPmDate),
        },
        {
            "alignment":          'center',
            "dataField":          'pmDueDate',
            "caption":            lang['NEXT_DUE_DATE'],
            "allowEditing":       false,
            "dataType":           'date',
            "calculateCellValue": data => dateToFrmtDate(data.pmDueDate),
        },
        {
            "alignment":    'center',
            "dataField":    'maintainedIntOrExt',
            "caption":      lang['MAINTAINED_INTERNAL_EXTERNAL'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'commRefNum',
            "caption":      lang['PROCEDURE_CODE'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'intervalType',
            "caption":      lang['INTERVAL_TYPE'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'intervalsQtyToDate',
            "caption":      lang['CURRENT_INTERVAL'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'pmIntervalFrequency',
            "caption":      lang['INTERVAL_FREQUENCY'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'pmIntervalsDue',
            "caption":      lang['INTERVAL_DUE'],
            "allowEditing": false,
        },
        {
            "alignment":    'center',
            "dataField":    'pmLastIntervalCompleted',
            "caption":      lang['LAST_INTERVAL_COMPLETED'],
            "allowEditing": false,
        },
        ];
        return columns;
    }
}
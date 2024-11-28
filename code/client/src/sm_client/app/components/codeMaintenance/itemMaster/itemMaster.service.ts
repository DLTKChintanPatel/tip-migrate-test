'use strict';
import {Injectable} from '@angular/core';
import {AngularDataService} from '../../../common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {TipGridColumn} from "../../tipBasicComponents/grid/grid.types";
import {
    GPlanningApprovalTypeListRequestDTO
} from "../../../common/dataservice/dto/gPlanningApprovalTypeListRequestDTO.model";
import {GetTcBomRecordsRequestDTO} from "../../../common/dataservice/dto/getTcBomRecordsRequestDTO.model";
import {
    CreateOrUpdateItemMasterHoldRequestDTO
} from "../../../common/dataservice/dto/createOrUpdateItemMasterHoldRequestDTO.model";
import {SaveItemMasterRequestDTO} from "../../../common/dataservice/dto/saveItemMasterRequestDTO.model";
import {UpdateTcBomRecordsRequestDTO} from "../../../common/dataservice/dto/updateTcBomRecordsRequestDTO.model";
import {MemoRequestDTO} from "../../../common/dataservice/dto/memoRequestDTO.model";
import { Observable } from 'rxjs';
import { Subject } from 'rxjs';

@Injectable({
    providedIn: 'root',
})

export class ItemMasterService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    private navigationSubject  = new Subject<NavAction>();
    navigate$ = this.navigationSubject.asObservable();

    getPlanningApprovalTypes(params: GPlanningApprovalTypeListRequestDTO) {
        return this.angularDataService.getPlanningApprovalTypeList(params).pipe(
            map(response => response.body)
        );
    }

    saveOrUpdateItemMasterHold(params: CreateOrUpdateItemMasterHoldRequestDTO) {
        return this.angularDataService.saveOrUpdateItemMasterHold(params).pipe(
            map(response => response.body)
        );
    }

    createOrUpdateItemMaster(params: SaveItemMasterRequestDTO): Observable<SaveItemMasterRequestDTO> {
        return this.angularDataService.createOrUpdateItemMaster(params).pipe(
            map(response => response.body)
        );
    }

    activateDeactivateItemMasterRecord(params: SaveItemMasterRequestDTO) {
        return this.angularDataService.activateDeactivateItemMasterRecord(params).pipe(
            map(response => response.body)
        );
    }

    getSnSetup() {
        return this.angularDataService.getSnSetup().pipe(
            map(response => response.body)
        );
    }

    getLowerLevelListByPartNumber(params: GetTcBomRecordsRequestDTO) {
        return this.angularDataService.getLowerLevelListByPartNumber(params).pipe(
            map(response => response.body)
        );
    }

    updateTcBomRecordsForItemMasterTcReqChange(params: UpdateTcBomRecordsRequestDTO) {
        return this.angularDataService.updateTcBomRecordsForItemMasterTcReqChange(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params)
            .pipe(map(response => response.body));
    }

    getUpdateTcBomListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'itemMasterGrid1',
                "alignment": 'center',
                "dataField": 'bomRecordLock',
                "caption": lang['BOM_RECORD_LOCKED'],
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.bomRecordLock == 'T' || data.bomRecordLock == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'llUlsn',
                "caption": lang['ULSN']
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartNumber',
                "caption": lang['UPPER_LEVEL_PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartRev',
                "caption": lang['UPPER_LEVEL_PART_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartPlanner',
                "caption": lang['UPPER_LEVEL_PART_PLANNER']
            },
            {
                "alignment": 'center',
                "dataField": 'ulWorkOrder',
                "caption": lang['UPPER_LEVEL_WORK_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'llPartNumber',
                "caption": lang['LOWER_LEVEL_PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'llPartPlanner',
                "caption": lang['LOWER_LEVEL_PART_PLANNER']
            },
            {
                "alignment": 'center',
                "dataField": 'traceBySerialNumber',
                "caption": lang['TRACE_BY_SERIAL_NUMBER'],
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceBySerialNumber == 'T' || data.traceBySerialNumber == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'traceByLotCode',
                "caption": lang['TRACE_BY_LOT_CODE'],
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceByLotCode == 'T' || data.traceByLotCode == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'traceByDateCode',
                "caption": lang['TRACE_BY_DATE_CODE'],
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceByDateCode == 'T' || data.traceByDateCode == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'traceByReceiverNumber',
                "caption": lang['TRACE_BY_RECEIVER_NUMBER'],
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceByReceiverNumber == 'T' || data.traceByReceiverNumber == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'traceByHeatCode',
                "caption": lang['TRACE_BY_HEAT_CODE'],
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceByHeatCode == 'T' || data.traceByHeatCode == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'traceByTraceCode',
                "caption": lang['TRACE_BY_TRACE_CODE'],
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceByTraceCode == 'T' || data.traceByTraceCode == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'traceByWorkOrder',
                "caption": lang['TRACE_BY_WORK_ORDER'],
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceByWorkOrder == 'T' || data.traceByWorkOrder == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'traceByUid',
                "caption": lang['TRACE_BY_UID'],
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceByUid == 'T' || data.traceByUid == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'traceByShelfLife',
                "caption": lang['TRACE_BY_SHELF_LIFE'],
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceByUid == 'T' || data.traceByUid == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'lifeCycleDuration',
                "caption": lang['LIFE_CYCLE_DURATION']
            },
            {
                "alignment": 'center',
                "dataField": 'timeControlledItem',
                "caption": lang['TIME_CONTROLLED_ITEM'],
                "dataType": "boolean",
                "calculateCellValue": function (data) {
                    let cellvalue = (data.timeControlledItem == 'T' || data.timeControlledItem == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'softwareRequired',
                "caption": lang['SOFTWARE_REQUIRED'],
                "dataType": "boolean",
                "calculateCellValue": function (data) {
                    let cellvalue = (data.softwareRequired == 'T' || data.softwareRequired == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'softwareType',
                "caption": lang['SOFTWARE_TYPE'],
                "calculateCellValue": function (data) {
                    let cellvalue = "";
                    if (data.softwareType == "N") {
                        cellvalue = lang['N_A'];
                    } else if (data.softwareType == "C") {
                        cellvalue = lang['CSC'];
                    } else if (data.softwareType == "I") {
                        cellvalue = lang['CSCI'];
                    }
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'itemType',
                "caption": lang['ITEM_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'traceByInventoryItemNumber',
                "caption": lang['TRACE_BY_INVENTORY_ITEM_NUMBER'],
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceByInventoryItemNumber == 'T' || data.traceByInventoryItemNumber == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption": lang['BUSINESS_UNIT']
            },
        ];
        return columns;
    }

    navigate(navAction: NavAction, e: MouseEvent) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Navigation triggered: auditProcesService', navAction);
        this.navigationSubject.next(navAction);
    }

}

export interface NavAction {
    action: 'first' | 'previous' | 'next' | 'last' ;
}
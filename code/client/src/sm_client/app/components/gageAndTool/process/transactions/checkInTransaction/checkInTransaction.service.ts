// LINT_TAG E36721F6CA4C5583A5B92BB5A9EA145EC1DAF28D67EF182EE0482D8A6BE566DD
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import { CurrentDateResponseDTO } from "../../../../../common/dataservice/dto/currentDateResponseDTO.model";
import { FindFormAssetNumberRequestDTO } from "../../../../../common/dataservice/dto/findFormAssetNumberRequestDTO.model";
import { FindFormAssetNumberResponseDTO } from "../../../../../common/dataservice/dto/findFormAssetNumberResponseDTO.model";
import { FindFormLoginIdRequestDTO } from "../../../../../common/dataservice/dto/findFormLoginIdRequestDTO.model";
import { FindFormLoginIdResponseDTO } from "../../../../../common/dataservice/dto/findFormLoginIdResponseDTO.model";
import { GetTransactionInByEmployeeListRequestDTO } from "../../../../../common/dataservice/dto/getTransactionInByEmployeeListRequestDTO.model";
import { GetTransactionInByEmployeeListResponseDTO } from "../../../../../common/dataservice/dto/getTransactionInByEmployeeListResponseDTO.model";
import { GetTransactionInFromCustomerListRequestDTO } from "../../../../../common/dataservice/dto/getTransactionInFromCustomerListRequestDTO.model";
import { GetTransactionInFromCustomerListResponseDTO } from "../../../../../common/dataservice/dto/getTransactionInFromCustomerListResponseDTO.model";
import { GetTransactionInFromSupplierListRequestDTO } from "../../../../../common/dataservice/dto/getTransactionInFromSupplierListRequestDTO.model";
import { GetTransactionInFromSupplierListResponseDTO } from "../../../../../common/dataservice/dto/getTransactionInFromSupplierListResponseDTO.model";
import { GetTransactionInFromTransferListRequestDTO } from "../../../../../common/dataservice/dto/getTransactionInFromTransferListRequestDTO.model";
import { GetTransactionInFromTransferListResponseDTO } from "../../../../../common/dataservice/dto/getTransactionInFromTransferListResponseDTO.model";
import { GtAssetToStockRoomDTO } from "../../../../../common/dataservice/dto/gtAssetToStockRoomDTO.model";
import { GtAssetToStockRoomSaveUpdateDeleteRequestDTO } from "../../../../../common/dataservice/dto/gtAssetToStockRoomSaveUpdateDeleteRequestDTO.model";
import { GtLocationRequestDTO } from "../../../../../common/dataservice/dto/gtLocationRequestDTO.model";
import { GtLocationResponseListDTO } from "../../../../../common/dataservice/dto/gtLocationResponseListDTO.model";
import { GtPreventMaintenanceRequestDTO } from "../../../../../common/dataservice/dto/gtPreventMaintenanceRequestDTO.model";
import { GtPreventMaintenanceResponseListDTO } from "../../../../../common/dataservice/dto/gtPreventMaintenanceResponseListDTO.model";
import { GtTransactionInByEmployeeResponseDTO } from "../../../../../common/dataservice/dto/gtTransactionInByEmployeeResponseDTO.model";
import { GtTypeGetRequestDTO } from "../../../../../common/dataservice/dto/gtTypeGetRequestDTO.model";
import { GtTypeRespDTO } from "../../../../../common/dataservice/dto/gtTypeRespDTO.model";
import { MemoRequestDTO } from "../../../../../common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "../../../../../common/dataservice/dto/memoResponseDTO.model";
import { SaveGtTransactionInByEmployeeRequestDTO } from "../../../../../common/dataservice/dto/saveGtTransactionInByEmployeeRequestDTO.model";
import { SaveGtTransactionInFromCustomerRequestDTO } from "../../../../../common/dataservice/dto/saveGtTransactionInFromCustomerRequestDTO.model";
import { SaveGtTransactionInFromCustomerResponseDTO } from "../../../../../common/dataservice/dto/saveGtTransactionInFromCustomerResponseDTO.model";
import { SaveGtTransactionInFromSupplierRequestDTO } from "../../../../../common/dataservice/dto/saveGtTransactionInFromSupplierRequestDTO.model";
import { SaveGtTransactionInFromSupplierResponseDTO } from "../../../../../common/dataservice/dto/saveGtTransactionInFromSupplierResponseDTO.model";
import { SaveGtTransactionInTransferInResponseDTO } from "../../../../../common/dataservice/dto/saveGtTransactionInTransferInResponseDTO.model";
import { ValidatePasswordRequestDTO } from "../../../../../common/dataservice/dto/validatePasswordRequestDTO.model";
import { ValidatePasswordResponseDTO } from "../../../../../common/dataservice/dto/validatePasswordResponseDTO.model";
import { SaveGtTransactionInTransferInRequestDTO } from "../../../../../common/dataservice/service/saveGtTransactionInTransferInRequestDTO.model";
import { TipGridColumn } from "../../../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class CheckInTransactionService {
    constructor ( private angularDataService: AngularDataService ) {
    }

    getGtType(params: GtTypeGetRequestDTO): Observable<GtTypeRespDTO> {
        return this.angularDataService.getGtType(params)
            .pipe(map(result => result.body));
    }

    getLoginIdList(params: FindFormLoginIdRequestDTO): Observable<FindFormLoginIdResponseDTO> {
        return this.angularDataService.getLoginIdList(params)
            .pipe(map(result => result.body));
    }

    getTransactionInFromSupplierList(params: GetTransactionInFromSupplierListRequestDTO): Observable<GetTransactionInFromSupplierListResponseDTO> {
        return this.angularDataService.getTransactionInFromSupplierList(params)
            .pipe(map(result => result.body));
    }

    getTransactionInFromTransferList(params: GetTransactionInFromTransferListRequestDTO): Observable<GetTransactionInFromTransferListResponseDTO> {
        return this.angularDataService.getTransactionInFromTransferList(params)
            .pipe(map(result => result.body));
    }

    getTransactionInByEmployeeList(params: GetTransactionInByEmployeeListRequestDTO): Observable<GetTransactionInByEmployeeListResponseDTO> {
        return this.angularDataService.getTransactionInByEmployeeList(params)
            .pipe(map(result => result.body));
    }

    getTransactionInFromCustomerList(params: GetTransactionInFromCustomerListRequestDTO): Observable<GetTransactionInFromCustomerListResponseDTO> {
        return this.angularDataService.getTransactionInFromCustomerList(params)
            .pipe(map(result => result.body));
    }

    saveGtTransactionInFromSupplier(params: SaveGtTransactionInFromSupplierRequestDTO): Observable<SaveGtTransactionInFromSupplierResponseDTO> {
        return this.angularDataService.saveGtTransactionInFromSupplier(params)
            .pipe(map(result => result.body));
    }

    saveGtTransactionInFromCustomer(params: SaveGtTransactionInFromCustomerRequestDTO): Observable<SaveGtTransactionInFromCustomerResponseDTO> {
        return this.angularDataService.saveGtTransactionInFromCustomer(params)
            .pipe(map(result => result.body));
    }

    checkInTransactionInByEmployee(params: SaveGtTransactionInByEmployeeRequestDTO): Observable<GtTransactionInByEmployeeResponseDTO> {
        return this.angularDataService.checkInTransactionInByEmployee(params)
            .pipe(map(result => result.body));
    }

    saveGtTransactionInTransferIn(params: SaveGtTransactionInTransferInRequestDTO): Observable<SaveGtTransactionInTransferInResponseDTO> {
        return this.angularDataService.saveGtTransactionInTransferIn(params)
            .pipe(map(result => result.body));
    }

    validatePassword(params: ValidatePasswordRequestDTO): Observable<ValidatePasswordResponseDTO> {
        return this.angularDataService.validatePassword(params)
            .pipe(map(result => result.body));
    }

    getPreventDefaultColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'checkInTransactionGrid1',
                "alignment": 'center',
                "dataField": 'intervalType',
                "caption":   lang['INTERVAL_TYPE']
            },
            {
				"id":	'checkInTransactionGrid2',
                "alignment": 'center',
                "dataField": 'intervalsQtyToDate',
                "caption":   lang['CURRENT_INTERVAL']
            },
            {
				"id":	'checkInTransactionGrid3',
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang['PROCEDURE_CODE']
            },
            {
				"id":	'checkInTransactionGrid4',
                "alignment": 'center',
                "dataField": 'pmDueDate',
                "dataType":  'date',
                "caption":   lang['DATE_NEXT_PM_DUE']
            },
            {
				"id":	'checkInTransactionGrid5',
                "alignment": 'center',
                "dataField": 'pmLastIntervalCompleted',
                "caption":   lang['LAST_INTERVAL_COMPLETED']
            },
            {
				"id":	'checkInTransactionGrid6',
                "alignment": 'center',
                "dataField": 'pmIntervalFrequency',
                "caption":   lang['INTERVAL_FREQUENCY']
            },
            {
				"id":	'checkInTransactionGrid7',
                "alignment": 'center',
                "dataField": 'pmIntervalsDue',
                "caption":   lang['INTERVAL_DUE']
            }
        ];
        return columns;
    }

    getgtMasterPreventiveMaintenance(params: GtPreventMaintenanceRequestDTO): Observable<GtPreventMaintenanceResponseListDTO> {
        return this.angularDataService.getgtMasterPreventiveMaintenance(params)
            .pipe(map(result => result.body));
    }

    getMemoText ( request: MemoRequestDTO ): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo( request )
            .pipe(map( result => result.body));
    }

    getCurrentDBTime(): Observable<CurrentDateResponseDTO> {
        return this.angularDataService.getCurrentDBTime()
            .pipe(map(result => result));
    }

    listStockRoomLocation( request: GtLocationRequestDTO): Observable<GtLocationResponseListDTO> {
        return this.angularDataService.listStockRoomLocation( request )
            .pipe(map(result => result));
    }
}

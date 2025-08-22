// LINT_TAG DABE49100D4BB1E22A10B7E0991A7C1B2A2615440D8F726A8C1DFFBAA00DBC90
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CurrentDateResponseDTO } from "src/sm_client/app/common/dataservice/dto/currentDateResponseDTO.model";
import { DateOfExpectedReturnForGtCheckOutRequestDTO } from "src/sm_client/app/common/dataservice/dto/dateOfExpectedReturnForGtCheckOutRequestDTO.model";
import { DateOfExpectedReturnForGtCheckOutResponseDTO } from "src/sm_client/app/common/dataservice/dto/dateOfExpectedReturnForGtCheckOutResponseDTO.model";
import { FindFormAssetNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormAssetNumberRequestDTO.model";
import { FindFormAssetNumberResponseDTO } from "src/sm_client/app/common/dataservice/dto/findFormAssetNumberResponseDTO.model";
import { FindFormLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model";
import { FindFormLoginIdResponseDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdResponseDTO.model";
import { GetAssetStatusListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAssetStatusListRequestDTO.model";
import { GetAssetStatusListResponseDTO } from "src/sm_client/app/common/dataservice/dto/getAssetStatusListResponseDTO.model";
import { GetTransactionInByEmployeeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getTransactionInByEmployeeListRequestDTO.model";
import { GetTransactionInByEmployeeListResponseDTO } from "src/sm_client/app/common/dataservice/dto/getTransactionInByEmployeeListResponseDTO.model";
import { GetTransactionInFromCustomerListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getTransactionInFromCustomerListRequestDTO.model";
import { GetTransactionInFromCustomerListResponseDTO } from "src/sm_client/app/common/dataservice/dto/getTransactionInFromCustomerListResponseDTO.model";
import { GetTransactionInFromSupplierListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getTransactionInFromSupplierListRequestDTO.model";
import { GetTransactionInFromSupplierListResponseDTO } from "src/sm_client/app/common/dataservice/dto/getTransactionInFromSupplierListResponseDTO.model";
import { GetTransactionInFromTransferListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getTransactionInFromTransferListRequestDTO.model";
import { GetTransactionInFromTransferListResponseDTO } from "src/sm_client/app/common/dataservice/dto/getTransactionInFromTransferListResponseDTO.model";
import { GtPreventMaintenanceRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtPreventMaintenanceRequestDTO.model";
import { GtPreventMaintenanceResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtPreventMaintenanceResponseDTO.model";
import { GtTransactionOutByEmployeeResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtTransactionOutByEmployeeResponseDTO.model";
import { GtTransactionOutToCustResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtTransactionOutToCustResponseDTO.model";
import { GtTransactionOutToSupResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtTransactionOutToSupResponseDTO.model";
import { GtTransactionOutToTransResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtTransactionOutToTransResponseDTO.model";
import { GtTypeGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtTypeGetRequestDTO.model";
import { GtTypeRespDTO } from "src/sm_client/app/common/dataservice/dto/gtTypeRespDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { SaveGtTransactionOutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveGtTransactionOutRequestDTO.model";
import { ValidatePasswordRequestDTO } from "src/sm_client/app/common/dataservice/dto/validatePasswordRequestDTO.model";
import { ValidatePasswordResponseDTO } from "src/sm_client/app/common/dataservice/dto/validatePasswordResponseDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { FindPartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model";
import { PartNumberInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/partNumberInfoRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class CheckOutTransactionService {
    constructor ( private angularDataService: AngularDataService ) {
    }

    getGtType(params: GtTypeGetRequestDTO): Observable<GtTypeRespDTO> {
        return this.angularDataService.getGtType(params)
            .pipe(map(response => response.body));
    }

    getLoginIdList(params: FindFormLoginIdRequestDTO): Observable<FindFormLoginIdResponseDTO> {
        return this.angularDataService.getLoginIdList(params)
            .pipe(map(response => response.body));
    }

    getTransactionInFromSupplierList(params: GetTransactionInFromSupplierListRequestDTO): Observable<GetTransactionInFromSupplierListResponseDTO> {
        return this.angularDataService.getTransactionInFromSupplierList(params)
            .pipe(map(response => response.body));
    }

    getTransactionInFromTransferList(params: GetTransactionInFromTransferListRequestDTO): Observable<GetTransactionInFromTransferListResponseDTO> {
        return this.angularDataService.getTransactionInFromTransferList(params)
            .pipe(map(response => response.body));
    }

    getTransactionInByEmployeeList(params: GetTransactionInByEmployeeListRequestDTO): Observable<GetTransactionInByEmployeeListResponseDTO> {
        return this.angularDataService.getTransactionInByEmployeeList(params)
            .pipe(map(response => response.body));
    }

    getTransactionInFromCustomerList(params: GetTransactionInFromCustomerListRequestDTO): Observable<GetTransactionInFromCustomerListResponseDTO> {
        return this.angularDataService.getTransactionInFromCustomerList(params)
            .pipe(map(response => response.body));
    }

    checkOutTransactionOutToSupplier(params: SaveGtTransactionOutRequestDTO): Observable<GtTransactionOutToSupResponseDTO> {
        return this.angularDataService.checkOutTransactionOutToSupplier(params)
            .pipe(map(response => response.body));
    }

    checkOutTransactionOutToCustomer(params: SaveGtTransactionOutRequestDTO): Observable<GtTransactionOutToCustResponseDTO> {
        return this.angularDataService.checkOutTransactionOutToCustomer(params)
            .pipe(map(response => response.body));
    }

    checkOutTransactionOutByEmployee(params: SaveGtTransactionOutRequestDTO): Observable<GtTransactionOutByEmployeeResponseDTO> {
        return this.angularDataService.checkOutTransactionOutByEmployee(params)
            .pipe(map(response => response.body));
    }

    checkOutTransactionOutToTransfer(params: SaveGtTransactionOutRequestDTO): Observable<GtTransactionOutToTransResponseDTO> {
        return this.angularDataService.checkOutTransactionOutToTransfer(params)
            .pipe(map(response => response.body));
    }

    validatePassword(params: ValidatePasswordRequestDTO): Observable<ValidatePasswordResponseDTO> {
        return this.angularDataService.validatePassword(params)
            .pipe(map(response => response.body));
    }

    getDateOfExpectedReturnForCheckOut(request: DateOfExpectedReturnForGtCheckOutRequestDTO): Observable<DateOfExpectedReturnForGtCheckOutResponseDTO> {
        return this.angularDataService.getDateOfExpectedReturnForCheckOut(request)
            .pipe(map(response => response.body));
    }

    validateAssetNumberWithStatus(request: FindFormAssetNumberRequestDTO): Observable<FindFormAssetNumberResponseDTO> {
        return this.angularDataService.validateAssetNumberWithStatus(request)
            .pipe(map(response => response.body));
    }

    getPartNumberInfoList(params: PartNumberInfoRequestDTO) {
        return this.angularDataService.getPartNumberInfoList(params);
    }

    getPreventDefaultColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'checkOutTransactionGrid1',
                "alignment": 'center',
                "dataField": 'intervalType',
                "caption":   lang['INTERVAL_TYPE']
            },
            {
				"id":	'checkOutTransactionGrid2',
                "alignment": 'center',
                "dataField": 'intervalsQtyToDate',
                "caption":   lang['CURRENT_INTERVAL']
            },
            {
				"id":	'checkOutTransactionGrid3',
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang['PROCEDURE_CODE']
            },
            {
				"id":	'checkOutTransactionGrid4',
                "alignment": 'center',
                "dataField": 'pmDueDate',
                "dataType":  'date',
                "caption":   lang['DATE_NEXT_PM_DUE']
            },
            {
				"id":	'checkOutTransactionGrid5',
                "alignment": 'center',
                "dataField": 'pmLastIntervalCompleted',
                "caption":   lang['LAST_INTERVAL_COMPLETED']
            },
            {
				"id":	'checkOutTransactionGrid6',
                "alignment": 'center',
                "dataField": 'pmIntervalFrequency',
                "caption":   lang['INTERVAL_FREQUENCY']
            },
            {
				"id":	'checkOutTransactionGrid7',
                "alignment": 'center',
                "dataField": 'pmIntervalsDue',
                "caption":   lang['INTERVAL_DUE']
            }
        ];
        return columns;
    }

    getgtMasterPreventiveMaintenance(params: GtPreventMaintenanceRequestDTO): Observable<GtPreventMaintenanceResponseDTO> {
        return this.angularDataService.getgtMasterPreventiveMaintenance(params)
            .pipe(map(response => response.body));
    }

    getMemoText ( request: MemoRequestDTO ): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo( request )
            .pipe(map(response => response.body ));
    }

    getCurrentDBTime(): Observable<CurrentDateResponseDTO> {
        return this.angularDataService.getCurrentDBTime()
            .pipe(map(response => response));
    }

    getAssetStatusList(request: GetAssetStatusListRequestDTO): Observable<GetAssetStatusListResponseDTO> {
        return this.angularDataService.getAssetStatusList(request)
            .pipe(map(response => response));
    }
}

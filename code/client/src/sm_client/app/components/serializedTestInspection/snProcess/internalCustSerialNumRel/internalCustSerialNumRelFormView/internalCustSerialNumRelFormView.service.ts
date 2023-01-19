// LINT_TAG D18F84C5B32FE184B3998ECC12D678D4E1851D6A8CFD626A095181C9F5149584
'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../../../common/dataservice/angularDataService.service";
import {TipGridColumn} from "../../../../tipBasicComponents/grid/grid.types";
import {InternalCustSerialNumRelQueryRequestDTO} from "../../../../../common/dataservice/dto/internalCustSerialNumRelQueryRequestDTO.model";
import {map} from "rxjs/operators";
import {GetTraceStatusInternCustSnRelHistRequestDTO} from "../../../../../common/dataservice/dto/getTraceStatusInternCustSnRelHistRequestDTO.model";
import {MemoRequestDTO} from "../../../../../common/dataservice/dto/memoRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class internalCustSerialNumRelFormViewService {
    constructor ( public angularDataService: AngularDataService) {}

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body)
        );
    }

    getGSerialAssignHistList(params: GetTraceStatusInternCustSnRelHistRequestDTO) {
        return this.angularDataService.getGSerialAssignHistList(params).pipe(
            map(response => response.body)
        );
    }

    getHistoryListGridColumns(lang: Map<string, string>){
        let columns: Array<TipGridColumn>  = [
            {
                alignment: 'center',
                dataField: 'operator',
                caption: lang["OPERATOR"]
            },
            {
                alignment: 'center',
                dataField: 'operatorName',
                caption: lang["OPERATOR_NAME"]
            },
            {
                alignment: 'center',
                dataField: 'revision',
                caption: lang["REVISION"]
            },
            {
                alignment: 'center',
                dataField: 'serialnum',
                caption: lang["INTERNAL_SERIAL_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'assignRevision',
                caption: lang["ASSIGN_REVISION"]
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang["PART_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'modelNumber',
                caption: lang["MODEL_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang["WORK_ORDER"]
            },
            {
                alignment: 'center',
                dataField: 'custSerialNumber',
                caption: lang["CUSTOMER_SERIAL_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'assetId',
                caption: lang["ASSET_ID"]
            },
            {
                alignment: 'center',
                dataField: 'salesOrderNum',
                caption: lang["SALES_ORDER_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'assetNumber',
                caption: lang["ASSET_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang["PROJECT"]
            },
            {
                alignment: 'center',
                dataField: 'contract',
                caption: lang["CONTRACT"]
            },
             {
                alignment: 'center',
                dataField: 'contractLine',
                caption: lang["CONTRACT_LINE"]
            },
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang["CUSTOMER_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'lastOperation',
                caption: lang["LAST_OPERATION"]
            },
            {
                alignment: 'center',
                dataField: 'locateCode',
                caption: lang["LOCATION_CODE"]
            }
        ];

        return columns;
    }


}

// LINT_TAG D18F84C5B32FE184B3998ECC12D678D4E1851D6A8CFD626A095181C9F5149584
'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {map} from "rxjs/operators";
import {GetTraceStatusInternCustSnRelHistRequestDTO} from "src/sm_client/app/common/dataservice/dto/getTraceStatusInternCustSnRelHistRequestDTO.model";
import {MemoRequestDTO} from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";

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
				"id":	'internalCustSerialNumRelFormViewGrid1',
                alignment: 'center',
                dataField: 'operator',
                caption: lang["OPERATOR"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid2',
                alignment: 'center',
                dataField: 'operatorName',
                caption: lang["OPERATOR_NAME"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid3',
                alignment: 'center',
                dataField: 'revision',
                caption: lang["REVISION"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid4',
                alignment: 'center',
                dataField: 'serialnum',
                caption: lang["INTERNAL_SERIAL_NUMBER"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid5',
                alignment: 'center',
                dataField: 'assignRevision',
                caption: lang["ASSIGN_REVISION"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid6',
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang["PART_NUMBER"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid7',
                alignment: 'center',
                dataField: 'modelNumber',
                caption: lang["MODEL_NUMBER"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid8',
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang["WORK_ORDER"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid9',
                alignment: 'center',
                dataField: 'custSerialNumber',
                caption: lang["CUSTOMER_SERIAL_NUMBER"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid10',
                alignment: 'center',
                dataField: 'assetId',
                caption: lang["ASSET_ID"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid11',
                alignment: 'center',
                dataField: 'salesOrderNum',
                caption: lang["SALES_ORDER_NUMBER"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid12',
                alignment: 'center',
                dataField: 'assetNumber',
                caption: lang["ASSET_NUMBER"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid13',
                alignment: 'center',
                dataField: 'project',
                caption: lang["PROJECT"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid14',
                alignment: 'center',
                dataField: 'contract',
                caption: lang["CONTRACT"]
            },
             {
				"id":	'internalCustSerialNumRelFormViewGrid15',
                alignment: 'center',
                dataField: 'contractLine',
                caption: lang["CONTRACT_LINE"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid16',
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang["CUSTOMER_NUMBER"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid17',
                alignment: 'center',
                dataField: 'lastOperation',
                caption: lang["LAST_OPERATION"]
            },
            {
				"id":	'internalCustSerialNumRelFormViewGrid18',
                alignment: 'center',
                dataField: 'locateCode',
                caption: lang["LOCATION_CODE"]
            }
        ];

        return columns;
    }

}

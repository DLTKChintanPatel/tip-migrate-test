
'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class InternalCustSerialNumRelListService {

    constructor ( public angularDataService: AngularDataService) {}

    getListGridColumns(lang: Map<string, string>, allowSecControlData: string) {
        let columns : Array<TipGridColumn>  = [
            {
				"id":	'internalCustSerialNumRelListGrid1',
                alignment: 'center',
                dataField: 'operator',
                caption: lang["OPERATOR"]
            },
            {
				"id":	'internalCustSerialNumRelListGrid2',
                alignment: 'center',
                dataField: 'operatorName',
                caption: lang["OPERATOR_NAME"]
            },

            {
                alignment: 'center',
                dataField: 'serialnum',
                caption: lang["INTERNAL_SERIAL_NUMBER"],
            },
            {
				"id":	'internalCustSerialNumRelListGrid3',
                alignment: 'center',
                dataField: 'assignRevision',
                caption: lang["ASSIGN_REVISION"]
            },
            {
				"id":	'internalCustSerialNumRelListGrid4',
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang["PART_NUMBER"]
            },
            {
				"id":	'internalCustSerialNumRelListGrid5',
                alignment: 'center',
                dataField: 'modelNumber',
                caption: lang["MODEL_NUMBER"]
            },
            {
				"id":	'internalCustSerialNumRelListGrid6',
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang["WORK_ORDER"]
            },
            {
				"id":	'internalCustSerialNumRelListGrid7',
                alignment: 'center',
                dataField: 'custSerialNumber',
                caption: lang["CUSTOMER_SERIAL_NUMBER"]
            },
            {
				"id":	'internalCustSerialNumRelListGrid8',
                alignment: 'center',
                dataField: 'assetId',
                caption: lang["ASSET_ID"]
            },
            {
				"id":	'internalCustSerialNumRelListGrid9',
                alignment: 'center',
                dataField: 'salesOrderNum',
                caption: lang["SALES_ORDER_NUMBER"]
            },
            {
				"id":	'internalCustSerialNumRelListGrid10',
                alignment: 'center',
                dataField: 'assetNumber',
                caption: lang["ASSET_NUMBER"]
            }
        ];
        if(allowSecControlData == "T"){
            columns.push(  {
                alignment: 'center',
                dataField: 'project',
                caption: lang["PROJECT"]
            })
            columns.push({
                alignment: 'center',
                dataField: 'contract',
                caption: lang["CONTRACT"]
            })
            columns.push( {
                alignment: 'center',
                dataField: 'contractLine',
                caption: lang["CONTRACT_LINE"]
            })
            columns.push({
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang["CUSTOMER_NUMBER"]
            })
            columns.push({
                alignment: 'center',
                dataField: 'lastOperation',
                caption: lang["LAST_OPERATION"]
            })
            columns.push({
                alignment: 'center',
                dataField: 'locateCode',
                caption: lang["LOCATION_CODE"]
            })
        }
        return columns;
    }

}

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class SfeOrderStatusService {
    constructor(private angularDataService: AngularDataService) {

    }

    getSpecificWOStatus(workOrder: string, operationCode: string, stepOrder: string, subStepOrder: string, serials: string[], partNum: string, isSerialized: boolean) {
        return this.angularDataService.getSpecificWOStatus(workOrder, operationCode, stepOrder, subStepOrder, serials, partNum, isSerialized).pipe(map(response => response.body));
    }

    getIPInspectRecordDetailColumns(lang: Map<string, string>): TipGridColumn[]{
        let columns: TipGridColumn[] = [
            {
                alignment: 'left',
                dataField: 'serialNum',
                caption: lang["SERIAL_NUMBER"],
            },
            {
                alignment: 'left',
                dataField: 'operationCode',
                caption: lang["OPERATION"],
            },
            {
                alignment: 'left',
                dataField: 'stepOrder',
                caption: lang["STEP_ORDER"],
            },
            {
                alignment: 'left',
                dataField: 'subStepOrder',
                caption: lang["SUB_STEP_ORDER"],
            },
            {
                alignment: 'left',
                dataField: 'ipsn',
                caption: lang["SEQUENCE_NUMBER"],
            },
            {
                alignment: 'left',
                dataField: 'inspStatus',
                caption: lang["STATUS"],
            },
            {
                alignment: 'left',
                dataField: 'dateInsp',
                dataType : 'date',
                caption: lang["DATE_STARTED"],
            },
            {
                alignment: 'left',
                dataField: 'startedBy',
                caption: lang["STARTED_BY"],
            },
            {
                alignment: 'left',
                dataField: 'dateCompleted',
                dataType : 'date',
                caption: lang["DATE_COMPLETED"],
            },
            {
                alignment: 'left',
                dataField: 'inspBy',
                caption: lang["COMPLETED_BY"],
            },
            {
                alignment: 'center',
                dataField: 'linkedNC',
                caption: lang["LINKED_NC"],
            }
        ];

        return columns;
    }

    getTestInspectRecordDetailColumns(lang: Map<string, string>): TipGridColumn[]{
        let columns: TipGridColumn[] = [
            {
                alignment: 'left',
                dataField: 'serialnum',
                caption: lang["SERIAL_NUMBER"],
            },
            {
                alignment: 'left',
                dataField: 'operation',
                caption: lang["OPERATION"],
            },
            {
                alignment: 'left',
                dataField: 'stepOrder',
                caption: lang["STEP_ORDER"],
            },
            {
                alignment: 'left',
                dataField: 'stepOrderSub',
                caption: lang["SUB_STEP_ORDER"],
            },
            {
                alignment: 'left',
                dataField: 'snsn',
                caption: lang["SEQUENCE_NUMBER"],
            },
            //{
            //    alignment: 'left',
            //    dataField: 'status',
            //    caption: lang["STATUS"],
            //},
            //{
            //    alignment: 'left',
            //    dataField: 'dateCompleted',
            //    caption: lang["DATE_STARTED"],
            //},
            //{
            //    alignment: 'left',
            //    dataField: 'startedBy',
            //    caption: lang["AUTHOR"],
            //},
            {
                alignment: 'left',
                dataField: 'opdatetime',
                dataType : 'date',
                caption: lang["DATE_COMPLETED"],
            },
            {
                alignment: 'left',
                dataField: 'operator',
                caption: lang["COMPLETED_BY"],
            },
            {
                alignment: 'center',
                dataField: 'linkedNC',
                caption: lang["LINKED_NC"],
            }
        ];

        return columns;
    }

    getNonconformanceColumns(lang: Map<string, string>): TipGridColumn[]{
        let columns: TipGridColumn[] = [
            {
                alignment: 'left',
                dataField: 'sn',
                caption: lang["SERIAL_NUMBER"],
            },
            {
                alignment: 'left',
                dataField: 'operationCode',
                caption: lang["OPERATION"],
            },
            {
                alignment: 'left',
                dataField: 'stepOrder',
                caption: lang["STEP_ORDER"],
            },
            //{
            //    alignment: 'left',
            //    dataField: 'subStepOrder',
            //    caption: lang["SUB_STEP_ORDER"],
            //},
            {
                alignment: 'left',
                dataField: 'ncnumber',
                caption: lang["NC_NUMBER"],
            },
            {
                alignment: 'left',
                dataField: 'ncStatus',
                caption: lang["STATUS"],
            },
            {
                alignment: 'left',
                dataField: 'ncDateCreat',
                dataType : 'date',
                caption: lang["DATE_STARTED"],
            },
            //{
            //    alignment: 'left',
            //    dataField: 'startedBy',
            //    caption: lang["AUTHOR"],
            //},
            //{
            //    alignment: 'left',
            //    dataField: 'dateCompleted',
            //    caption: lang["DATE_COMPLETED"],
            //},
            //{
            //    alignment: 'left',
            //    dataField: 'inspBy',
            //    caption: lang["COMPLETED_BY"],
            //}
        ];

        return columns;
    }

    getTraceableConfigurationColumns(lang: Map<string, string>): TipGridColumn[]{
        let columns: TipGridColumn[] = [
            {
                dataField: 'ulSerialNumber',
                caption: lang["SERIAL_NUMBER"],
            },
            {
                dataField: 'isConfigComplete',
                caption: lang["COMPLETED"],
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.isConfigComplete == 'T' || data.isConfigComplete == true)? true: false;
                    return cellvalue;
                },
            },
            {
                dataField: 'deviceApproved',
                caption: lang["APPROVED"],
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.deviceApproved == 'T' || data.deviceApproved == true)? true: false;
                    return cellvalue;
                },
            }
            //{
            //    alignment: 'left',
            //    dataField: 'dateInsp',
            //    caption: lang["DATE_STARTED"],
            //},
            //{
            //    alignment: 'left',
            //    dataField: 'startedBy',
            //    caption: lang["OPERATION_STATE"],
            //},
            //{
            //    alignment: 'left',
            //    dataField: 'dateCompleted',
            //    caption: lang["DATE_COMPLETED"],
            //},
            //{
            //    alignment: 'left',
            //    dataField: 'inspBy',
            //    caption: lang["COMPLETED_BY"],
            //}
        ];

        return columns;
    }
}
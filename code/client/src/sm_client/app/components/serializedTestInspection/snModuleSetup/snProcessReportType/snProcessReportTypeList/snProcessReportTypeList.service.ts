// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
  providedIn: 'root',
})

export class SnProcessReportTypeListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSnProcReportTypeList() {
        return this.angularDataService.getSnProcessReportTypeList().pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'snProcessReportTypeListGrid1',
                "alignment":          'center',
                "dataField":          'snRptType',
                "caption":            lang['REPORT_TYPE']
            },
            {
				"id":	'snProcessReportTypeListGrid2',
                "alignment":          'center',
                "dataField":          'snRptTypeOrder',
                "caption":            lang['DISPLAY_ORDER']
            },
            {
				"id":	'snProcessReportTypeListGrid3',
                "alignment":          'center',
                "dataField":          'listNc',
                "caption":            lang['LIST_NC'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.listNc == 'T' || data.listNc == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'listLinkedCa',
                "caption":            lang['LIST_LINKED_CA'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.listLinkedCa == 'T' || data.listLinkedCa == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'listRiSummary',
                "caption":            lang['LIST_RI_SUMMARY'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.listRiSummary == 'T' || data.listRiSummary == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'listIpSummary',
                "caption":            lang['LIST_IP_SUMMARY'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.listIpSummary == 'T' || data.listIpSummary == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'listTiSummary',
                "caption":            lang['LIST_TEST_INPSECTION_SUMMARY'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.listTiSummary == 'T' || data.listTiSummary == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'showDevHistApproval',
                "caption":            lang['SHOW_DEVICE_HISTORY_APPROVALS'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.showDevHistApproval == 'T' || data.showDevHistApproval == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'addPageFooter',
                "caption":            lang['SHOW_FOOTER'],
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.addPageFooter == 'T' || data.addPageFooter == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'businessUnit',
                "caption":            lang['BUSINESS_UNIT']
            },
        ];
        return columns;
    }
}


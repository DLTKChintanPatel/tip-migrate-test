// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class CauseCodeListService {
    constructor() {
    }

    getListGridColumns(lang: any) {
      let columns : Array<TipGridColumn> = [
        {
				"id":	'causeCodeListGrid1',
            "alignment": 'center',
            "dataField": 'causeCode',
            "caption":   lang.CAUSE_CODE
        },
        {
				"id":	'causeCodeListGrid2',
            "alignment": 'center',
            "dataField": 'causeLongDesc',
            "caption":   lang.DESCRIPTION
        },
        {
				"id":	'causeCodeListGrid3',
            "alignment":          'center',
            "dataField":          'chargeV',
            "caption":            lang.CHARGE_SUPPLIER_WITH_FAILURE,
            "calculateCellValue": function (data) {
                let cellvalue = (data.chargeV == 'T' || data.chargeV == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'preventClosureIfUsed',
            "caption":   lang.PREVENT_CLOSURE_OF_AN_NC_IF_CAUSE_CODE_IS_USED,
            "width":     150
        },
        {
            "alignment":          'center',
            "dataField":          'allowPortalView',
            "caption":            lang.ALLOW_CA_NC_CH_RECORD_TO_BE_VIEWABLE_FROM_PORTAL,
            "width":              215,
            "calculateCellValue": function (data) {
                let cellvalue = (data.allowPortalView == 'T' || data.allowPortalView == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'ncTrace',
            "caption":            lang.APPLIES_TO_NC,
            "calculateCellValue": function (data) {
                let cellvalue = (data.ncTrace == 'T' || data.ncTrace == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'caTrace',
            "caption":            lang.APPLIES_TO_CA,
            "calculateCellValue": function (data) {
                let cellvalue = (data.caTrace == 'T' || data.caTrace == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'ncTraceCauseScr',
            "caption":            lang.APPLIES_TO_NC_CAUSE,
            "calculateCellValue": function (data) {
                let cellvalue = (data.ncTraceCauseScr == 'T' || data.ncTraceCauseScr == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'chTrace',
            "caption":            lang.APPLIES_TO_CH,
            "calculateCellValue": function (data) {
                let cellvalue = (data.chTrace == 'T' || data.chTrace == true) ? true : false;
                return cellvalue;
            },
        },
        // {
        //     "alignment":          'center',
        //     "dataField":          'appliesToSpr',
        //     "caption":            lang.APPLIES_TO_SPR,
        //     "calculateCellValue": function (data) {
        //         let cellvalue = (data.appliesToSpr == 'T' || data.appliesToSpr == true) ? true : false;
        //         return cellvalue;
        //     },
        // },
        {
            "alignment":          'center',
            "dataField":          'appliesToFracas',
            "caption":            lang.APPLIES_TO_FRACAS,
            "calculateCellValue": function (data) {
                let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'resetSkipLot',
            "caption":            lang.RESET_SKIP_LOT,
            "calculateCellValue": function (data) {
                let cellvalue = (data.resetSkipLot == 'T' || data.resetSkipLot == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'appliesToSampling',
            "caption":            lang.APPLIES_TO_AUTO_SAMPLING,
            "width":              185,
            "calculateCellValue": function (data) {
                let cellvalue = (data.appliesToSampling == 'T' || data.appliesToSampling == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'updateSkipLotWca',
            "caption":            lang.WCA_APP,
            "calculateCellValue": function (data) {
                let cellvalue = (data.updateSkipLotWca == 'T' || data.updateSkipLotWca == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'updateSkipLotWcl',
            "caption":            lang.WCL_APP,
            "calculateCellValue": function (data) {
                let cellvalue = (data.updateSkipLotWcl == 'T' || data.updateSkipLotWcl == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'updateSkipLotCls',
            "caption":            lang.CLS_APP,
            "calculateCellValue": function (data) {
                let cellvalue = (data.updateSkipLotCls == 'T' || data.updateSkipLotCls == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        },
        {
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataType":  'date',
            "caption":   lang.DATE_REVISED,
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
        }
      ];

      return columns;
  }
}
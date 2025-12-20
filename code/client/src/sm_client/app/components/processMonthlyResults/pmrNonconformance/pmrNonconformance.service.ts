'use strict';
import {Injectable} from "@angular/core";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class PmrNonconformanceService {
    constructor() {
    }

    getEarlyLateGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'pmrNonconformanceGrid1',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncDisposition',
                "caption":      lang['NC_DISPOSITION'],
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'scaleFactor',
                "caption":      lang['SCALE_FACTOR'],
            }
        ];
        return columns;
    }

    getPODeliveryGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'pmrNonconformanceGrid2',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncSupplier',
                "caption":      lang['SUPPLIER']
            },
            {
				"id":	'pmrNonconformanceGrid3',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang['SITE_CODE']
            },
            {
				"id":	'pmrNonconformanceGrid4',
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'typeSrClass',
                "caption":      lang['RATING_TYPE']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncNumber',
                "caption":      lang['NC_NUMBER']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncStatus',
                "caption":      lang['STATUS']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncPn',
                "caption":      lang['PART_NUMBER']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'lotsRated',
                "caption":      lang['LOTS_RATED']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'piecesRated',
                "caption":      lang['PIECES_RATED']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncQtyNc',
                "caption":      lang['QUANTITY_NONCONFORMING']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncLotQty',
                "caption":      lang['LOT_QUANTITY']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncDateDisp',
                "dataType":     'date',
                "caption":      lang['DATE_DISPOSITIONED']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncDateCLS',
                "dataType":     'date',
                "caption":      lang['NC_DATE_CLOSED']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncDateAppr',
                "dataType":     'date',
                "caption":      lang['DATE_APPROVED']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncType',
                "caption":      lang['TYPE']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncTypeRev',
                "caption":      lang['TYPE_REVISION']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncLetter',
                "caption":      lang['LETTER']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'lineNumber',
                "caption":      lang['LINE_NUMBER']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'causeCode',
                "caption":      lang['CAUSE_CODE']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'disposition',
                "caption":      lang['DISPOSITION']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'lineQty',
                "caption":      lang['LINE_QUANTITY']
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }

}
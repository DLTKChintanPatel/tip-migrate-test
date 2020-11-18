// LINT_TAG 245F706A952C9155C96CA8C5BC0B19D7B386198566FAAB438BF6B6067970026D
'use strict';
import $log from 'hlog';

class PmrNonconformanceService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getEarlyLateGridColumns(lang) {
        let columns = [
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncDisposition',
                "caption":      lang.NC_DISPOSITION,
                // "width":        120
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'scaleFactor',
                "caption":      lang.SCALE_FACTOR,
                // "width":        90
            }
        ];
        return columns;
    }
    getPmrNonconformanceGridColumns(lang) {
        let columns = [
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncSupplier',
                "caption":      lang.SUPPLIER
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang.SITE_CODE
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'typeSrClass',
                "caption":      lang.RATING_TYPE
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncNumber',
                "caption":      lang.NC_NUMBER
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncStatus',
                "caption":      lang.STATUS
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncPn',
                "caption":      lang.PART_NUMBER
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'lotsRated',
                "caption":      lang.LOTS_RATED
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'piecesRated',
                "caption":      lang.PIECES_RATED
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncQtyNc',
                "caption":      lang.QUANTITY_NONCONFORMING
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncLotQty',
                "caption":      lang.LOT_QUANTITY
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncDateDisp',
                "dataType":     'date',
                "caption":      lang.DATE_DISPOSITIONED
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncDateCLS',
                "dataType":     'date',
                "caption":      lang.NC_DATE_CLOSED
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncDateAppr',
                "dataType":     'date',
                "caption":      lang.DATE_APPROVED
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncType',
                "caption":      lang.TYPE
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncTypeRev',
                "caption":      lang.TYPE_REVISION
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'ncLetter',
                "caption":      lang.LETTER
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'lineNumber',
                "caption":      lang.LINE_NUMBER
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'causeCode',
                "caption":      lang.CAUSE_CODE
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'disposition',
                "caption":      lang.DISPOSITION
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'lineQty',
                "caption":      lang.LINE_QUANTITY
            }, {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new PmrNonconformanceService(dataService);
    }
}

PmrNonconformanceService.factory.$inject = [ 'dataService' ];
export default PmrNonconformanceService;


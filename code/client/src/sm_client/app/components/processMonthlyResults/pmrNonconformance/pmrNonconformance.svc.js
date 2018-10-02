// LINT_TAG 2108E3A55DA54647F0B4D40990392DE2F2B9BD38823282522532E858794506C8
'use strict';
import $log from 'hlog';

class PmrNonconformanceService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getEarlyLateGridColumns(lang) {
        let columns = [
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'ncDisposition',
                caption: lang.NC_DISPOSITION,
                width: 120
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'scaleFactor',
                caption: lang.SCALE_FACTOR,
                width: 90
            }
        ];
        return columns;
    }
    getPmrNonconformanceGridColumns(lang) {
        let columns = [
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'typeSrClass',
                caption: lang.RATING_TYPE
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'ncNumber',
                caption: lang.NC_NUMBER
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'ncStatus',
                caption: lang.STATUS
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'ncPn',
                caption: lang.PART_NUMBER
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'lotsRated',
                caption: lang.LOTS_RATED
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'piecesRated',
                caption: lang.PIECES_RATED
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'ncQtyNc',
                caption: lang.QUANTITY_NONCONFORMING
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'ncLotQty',
                caption: lang.LOT_QUANTITY
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'ncDateDisp',
                caption: lang.DATE_DISPOSITIONED
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'ncDateCLS',
                caption: lang.NC_DATE_CLOSED
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'ncDateAppr',
                caption: lang.DATE_APPROVED
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'ncType',
                caption: lang.TYPE
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'ncTypeRev',
                caption: lang.TYPE_REVISION
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'ncLetter',
                caption: lang.LETTER
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'lineNumber',
                caption: lang.LINE_NUMBER
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'causeCode',
                caption: lang.CAUSE_CODE
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'disposition',
                caption: lang.DISPOSITION
            }, {
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'lineQty',
                caption: lang.LINE_QUANTITY
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new PmrNonconformanceService(dataService);
    }
}

PmrNonconformanceService.factory.$inject = ['dataService'];
export default PmrNonconformanceService;



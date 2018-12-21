// LINT_TAG E018764F2ADC4FBB966468912CE21296C8D8E02258CCABCC0F13A0D0885B6517
'use strict';

class DMVoidDocumentListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'dmnumber',
                caption: lang.NCNUMBER
            },
            {
                alignment: 'center',
                dataField: 'dmRev',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'dmPn',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'dmStatus',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang.WORK_ORDER
            },
            {
                alignment: 'center',
                dataField: 'dmRecNum',
                caption: lang.RECEIVER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'dmPo',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'dmLn',
                caption: lang.PO_LINE
            },
            {
                alignment: 'center',
                dataField: 'dmSupplier',
                caption: lang.SUPPLIER
            }
        ];

        return columns;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DMVoidDocumentListService( dataService );
    }
}

DMVoidDocumentListService.factory.$inject = [ 'dataService' ];
export default DMVoidDocumentListService;

// LINT_TAG 7BA9A0BAF1FEAF3203349A4DB5EE492ED0D0F1C442A254AA88C8080ADF0F7C00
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

// LINT_TAG 7BA9A0BAF1FEAF3203349A4DB5EE492ED0D0F1C442A254AA88C8080ADF0F7C00
'use strict';

class NcVoidListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'ncnumber',
                caption: lang.NCNUMBER
            },
            {
                alignment: 'center',
                dataField: 'ncRev',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'ncPn',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'ncStatus',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang.WORK_ORDER
            },
            {
                alignment: 'center',
                dataField: 'ncRecNum',
                caption: lang.RECEIVER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'ncPo',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'ncLn',
                caption: lang.PO_LINE
            },
            {
                alignment: 'center',
                dataField: 'ncSupplier',
                caption: lang.SUPPLIER
            }
        ];

        return columns;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcVoidListService( dataService );
    }
}

NcVoidListService.factory.$inject = [ 'dataService' ];
export default NcVoidListService;

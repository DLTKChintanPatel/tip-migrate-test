// LINT_TAG E6F98BC77FBCBCC7B5B8B21908FB4AEC74171730E8609290E8D731BE5089F1ED
'use strict';

class CaVoidListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'canumber',
                caption: lang.CANUMBER
            },
            {
                alignment: 'center',
                dataField: 'caRev',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'caPn',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'caStatus',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang.WORK_ORDER
            },
            {
                alignment: 'center',
                dataField: 'caRecNum',
                caption: lang.RECEIVER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'caPo',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'caLn',
                caption: lang.PO_LINE
            },
            {
                alignment: 'center',
                dataField: 'caSupplier',
                caption: lang.SUPPLIER
            }
        ];

        return columns;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CaVoidListService( dataService );
    }
}

CaVoidListService.factory.$inject = [ 'dataService' ];
export default CaVoidListService;

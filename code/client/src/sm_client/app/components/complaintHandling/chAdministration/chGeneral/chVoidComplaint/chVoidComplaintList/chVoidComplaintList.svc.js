// LINT_TAG 239BD13C6338061C0E0228B91F7C3D94CDC53166332AAD54BC52530BC655012C
'use strict';

class ChVoidComplaintListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'chnumber',
                caption: lang.CH_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'chLetter',
                caption: lang.CH_LETTER
            },
            {
                alignment: 'center',
                dataField: 'sourceCode',
                caption: lang.SOURCE
            },
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang.CUSTOMER
            },
            {
                alignment: 'center',
                dataField: 'customerType',
                caption: lang.CUSTOMER_TYPE
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'productModelNum',
                caption: lang.MODEL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'lotNumber',
                caption: lang.LOT_CODE
            },
            {
                alignment: 'center',
                dataField: 'serialNum',
                caption: lang.SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'chDateAware',
                caption: lang.DATE_AWARE
            },
            {
                alignment: 'center',
                dataField: ' dateOfIncident',
                caption: lang.DATE_OF_INCIDENT
            },
            {
                alignment: 'center',
                dataField: 'ncsn',
                caption: lang.NC_NUMBER
            },
        ]
        return columns;
    }

    static factory(dataService) {
        return new ChVoidComplaintListService(dataService);
    }
}

ChVoidComplaintListService.factory.$inject = ['dataService'];
export default ChVoidComplaintListService;

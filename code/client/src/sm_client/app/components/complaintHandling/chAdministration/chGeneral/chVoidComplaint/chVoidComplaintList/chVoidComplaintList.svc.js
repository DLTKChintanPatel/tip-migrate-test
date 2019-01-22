// LINT_TAG D8A1CE0361C88E32D3CB5C2995D2A637E587B43C8B1D1A8A9F6B3E9A07FF87AB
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

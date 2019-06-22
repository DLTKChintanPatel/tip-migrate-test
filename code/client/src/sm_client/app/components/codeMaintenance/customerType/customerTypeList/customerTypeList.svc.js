// LINT_TAG 12380BAF857FF8134217F929C5E046FFCF92F2C1D0139853ADEEB11842A7DA89
'use strict';

class CustomerTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'customerType',
                caption: lang.CUSTOMER_TYPE
            },
            {
                alignment: 'center',
                dataField: 'customerTypeDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new CustomerTypeListService(dataService);
    }
}

CustomerTypeListService.factory.$inject = ['dataService'];
export default CustomerTypeListService;

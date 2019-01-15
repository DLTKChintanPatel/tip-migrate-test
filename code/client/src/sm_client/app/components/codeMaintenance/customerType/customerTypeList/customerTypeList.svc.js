// LINT_TAG C7A383DA7FD759903C431A72301F3B3EECFAB4F755E5AD3821187584394E6D11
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

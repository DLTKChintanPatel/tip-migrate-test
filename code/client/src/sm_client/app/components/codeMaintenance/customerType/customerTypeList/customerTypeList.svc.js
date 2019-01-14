// LINT_TAG 6BE317DE64CBEAB34DD8FDE5DD83475BB144AE6C7B1F20A85D3F846A623BD72F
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

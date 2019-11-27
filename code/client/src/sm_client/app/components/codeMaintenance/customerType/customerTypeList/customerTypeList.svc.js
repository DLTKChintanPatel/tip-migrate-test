// LINT_TAG 33C635D630ADCAE908DD5A0A2382080257821E8E952AA7BDB4ABC8D0B5A734AE
'use strict';

class CustomerTypeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'customerType',
                "caption":   lang.CUSTOMER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'customerTypeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new CustomerTypeListService(dataService);
    }
}

CustomerTypeListService.factory.$inject = [ 'dataService' ];
export default CustomerTypeListService;

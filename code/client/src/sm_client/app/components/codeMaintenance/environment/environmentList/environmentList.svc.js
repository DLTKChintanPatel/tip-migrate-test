// LINT_TAG 908FF32C166C15B293C1A4464A612D9DB58BE8038180D397ABEEAD5F6D6BBD0C
'use strict';

class EnvironmentListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'environment',
                caption: lang.ENVIRONMENT
            },
            {
                alignment: 'center',
                dataField: 'environmentDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        ]
        return columns;
    }

    static factory(dataService) {
        return new EnvironmentListService(dataService);
    }
}

EnvironmentListService.factory.$inject = ['dataService'];
export default EnvironmentListService;

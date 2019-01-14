// LINT_TAG D5AE235A7145416BBDFFE38944069466E3A32962A39E8B9D300DB739B2A1B826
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

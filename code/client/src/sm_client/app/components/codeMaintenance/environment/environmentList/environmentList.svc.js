// LINT_TAG FEDF0D0B94014E07BEA5A1ED4DFDB0FBD14CB82AF4C49926311BE2BFA482C486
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

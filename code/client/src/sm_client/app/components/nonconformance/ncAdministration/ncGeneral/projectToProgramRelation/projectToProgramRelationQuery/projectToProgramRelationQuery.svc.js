// LINT_TAG 6AB11100323AC5746055AB3A207532ED06B88F2C7FCFE50B66F489D3633B0434
'use strict';
import $log from 'hlog';

class projectToProgramRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new projectToProgramRelationQueryService(dataService);
    }
}

projectToProgramRelationQueryService.factory.$inject = ['dataService'];
export default projectToProgramRelationQueryService;
// LINT_TAG 25C88D9089D00C2D37B54B0B8923B760F7573F34362581503B59D91DC4536178
'use strict';
import $log from 'hlog';

class globalProductParametersPasswordRequirementsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new globalProductParametersPasswordRequirementsService(dataService);
    }
}

globalProductParametersPasswordRequirementsService.factory.$inject = ['dataService'];
export default globalProductParametersPasswordRequirementsService;
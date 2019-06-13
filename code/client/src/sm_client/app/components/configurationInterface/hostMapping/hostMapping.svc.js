// LINT_TAG D27C2F6A9E96B34332958AB7869F3DCE9F224BB6260B7543177602724153E978
'use strict';
import $log from 'hlog';

class hostMappingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new hostMappingService(dataService);
    }
}

hostMappingService.factory.$inject = [ 'dataService' ];
export default hostMappingService;

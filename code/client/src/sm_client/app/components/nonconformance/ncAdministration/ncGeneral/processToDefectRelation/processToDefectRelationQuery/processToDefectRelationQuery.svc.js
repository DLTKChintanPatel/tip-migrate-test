// LINT_TAG 6CD161E96E93BD78C76172E9B539989A41F70383C662A03C19B260E3EF213962
'use strict';
import $log from 'hlog';

class processToDefectRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new processToDefectRelationQueryService(dataService);
    }
}

processToDefectRelationQueryService.factory.$inject = ['dataService'];
export default processToDefectRelationQueryService;
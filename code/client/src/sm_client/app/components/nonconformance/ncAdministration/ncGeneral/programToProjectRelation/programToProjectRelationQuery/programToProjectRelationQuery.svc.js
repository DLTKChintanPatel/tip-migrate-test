// LINT_TAG 42D7A14086A8DC19129A9BFD3C244314AF0DC0E750F3E23400E756AB17C9909F
'use strict';
import $log from 'hlog';

class programToProjectRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new programToProjectRelationQueryService(dataService);
    }
}

programToProjectRelationQueryService.factory.$inject = ['dataService'];
export default programToProjectRelationQueryService;
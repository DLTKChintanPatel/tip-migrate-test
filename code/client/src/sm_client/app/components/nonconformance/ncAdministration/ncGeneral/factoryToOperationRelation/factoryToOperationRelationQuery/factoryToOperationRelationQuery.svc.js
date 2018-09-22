// LINT_TAG DADCB5486B42C90869C558316BA0DC578E59CEBC8EB9982668251035EC7EC83F
'use strict';
import $log from 'hlog';

class factoryToOperationRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToOperationRelationQueryService(dataService);
    }
}

factoryToOperationRelationQueryService.$inject = ['dataService'];
export default factoryToOperationRelationQueryService;
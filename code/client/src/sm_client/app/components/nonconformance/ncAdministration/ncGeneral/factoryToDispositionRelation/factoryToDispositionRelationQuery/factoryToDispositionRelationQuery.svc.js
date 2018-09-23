// LINT_TAG DADCB5486B42C90869C558316BA0DC578E59CEBC8EB9982668251035EC7EC83F
'use strict';
import $log from 'hlog';

class factoryToDispositionRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToDispositionRelationQueryService(dataService);
    }
}

factoryToDispositionRelationQueryService.$inject = ['dataService'];
export default factoryToDispositionRelationQueryService;
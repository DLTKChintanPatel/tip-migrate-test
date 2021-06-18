// LINT_TAG 758C1569B81AC90A27F33290F18871BD74D21F9EFF864DB8A3F94727F72F87F7
'use strict';

class preventionControlFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new preventionControlFormViewService( dataService );
    }
}

preventionControlFormViewService.factory.$inject = [ 'dataService' ];
export default preventionControlFormViewService;

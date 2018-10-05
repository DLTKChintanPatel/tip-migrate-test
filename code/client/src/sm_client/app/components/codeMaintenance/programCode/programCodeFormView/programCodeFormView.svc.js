// LINT_TAG AFC07FF69C3F46ECEEA58E4F8B9732C74FC3ED3A80828D37B7BB15CFE86F112F
'use strict';

class programCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeFormViewService( dataService );
    }
}

programCodeFormViewService.factory.$inject = [ 'dataService' ];
export default programCodeFormViewService;

// LINT_TAG E72809DC742D11BF1287059F2CF164523BF9A15DEE369FFB7141993F71A69A67
'use strict';

class logEventsFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new logEventsFormViewService( dataService );
    }
}

logEventsFormViewService.factory.$inject = [ 'dataService' ];
export default logEventsFormViewService;

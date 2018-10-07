// LINT_TAG 59B555EC0FAF1E35E364B92DFAAFB5BB5B97D32E5A980BA51D0B9F032E69C0E9
'use strict';

class workOrderTypeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new workOrderTypeFormViewService( dataService );
    }
}

workOrderTypeFormViewService.factory.$inject = [ 'dataService' ];
export default workOrderTypeFormViewService;

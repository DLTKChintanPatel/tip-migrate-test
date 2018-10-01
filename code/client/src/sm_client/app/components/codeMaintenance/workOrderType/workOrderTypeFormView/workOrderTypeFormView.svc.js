// LINT_TAG 41B24E2B3683910E69B7B3C137819ACDCE105C8EFDAE6722D1865110191AC104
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

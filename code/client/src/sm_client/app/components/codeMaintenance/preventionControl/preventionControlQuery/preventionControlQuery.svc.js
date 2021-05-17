// LINT_TAG CD196992789F72F5345540D1E893D11E6AF5029C7FF4FADFF636EC6631AF54F2
'use strict';

class preventionControlQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new preventionControlQueryService( dataService );
    }
}

preventionControlQueryService.factory.$inject = [ 'dataService' ];
export default preventionControlQueryService;
// LINT_TAG 2E783670D40413D6D2CF493534DFBFEEA0375ECF2E02B997E57C52BC21E7E362
'use strict';

class FailureModeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FailureModeService( dataService );
    }
}

FailureModeService.factory.$inject = [ 'dataService' ];
export default FailureModeService;
// LINT_TAG 24E6446DE816740ABE1670137D42A42DF805102030F448D2B69583EE0FE6CFD7
'use strict';

class SampleMethodFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new SampleMethodFormViewService( dataService );
    }
}

SampleMethodFormViewService.factory.$inject = [ 'dataService' ];
export default SampleMethodFormViewService;

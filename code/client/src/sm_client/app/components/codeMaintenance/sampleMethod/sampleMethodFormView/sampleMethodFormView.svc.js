// LINT_TAG 5B9F3B1DC681B2BBAB6D430145146B02EB16D7184BF00E538E6D663F08FC4E3E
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

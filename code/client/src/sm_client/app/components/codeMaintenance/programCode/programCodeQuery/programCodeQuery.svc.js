// LINT_TAG B89E02BCCEDF814A0E8B8FA37D15111613EB2E7BDCDE327333B80ADE2002F34B
'use strict';

class programCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeQueryService( dataService );
    }
}

programCodeQueryService.factory.$inject = [ 'dataService' ];
export default programCodeQueryService;
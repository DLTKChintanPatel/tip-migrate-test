// LINT_TAG 76DCD0C2D6690DE238CA407409E1FEAE719812158DF09E1069560E7FFBC9FA09
'use strict';

class SourceCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSourceCodeList(params) {
        return this.dataService.getSourceCodeList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new SourceCodeQueryService( dataService );
    }
}

SourceCodeQueryService.factory.$inject = [ 'dataService' ];
export default SourceCodeQueryService;
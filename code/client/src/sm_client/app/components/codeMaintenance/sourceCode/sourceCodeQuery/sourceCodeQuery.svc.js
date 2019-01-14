// LINT_TAG 6A3CCC98145E0F53C895060D00BBE0B309F081CCE93F509583835F71D2934F71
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
// LINT_TAG 870075A43F96BC7EFAD560C74B4B7A0224576F0EF88B40512694917C281CEDE7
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
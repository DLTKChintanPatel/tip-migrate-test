// LINT_TAG 192C63CA7E9D764C03CD6B2390C17C7CA6EDC13F8D57055FCB883C2D08E8C0B7
'use strict';

class SourceCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new SourceCodeFormViewService( dataService );
    }
}

SourceCodeFormViewService.factory.$inject = [ 'dataService' ];
export default SourceCodeFormViewService;

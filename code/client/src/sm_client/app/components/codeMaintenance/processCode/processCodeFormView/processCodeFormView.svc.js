// LINT_TAG 5AEA3F3089A040298824DAFEB35C968BD1A7386B51395524406913211C9DDA1D
'use strict';

class processCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new processCodeFormViewService( dataService );
    }
}

processCodeFormViewService.factory.$inject = [ 'dataService' ];
export default processCodeFormViewService;

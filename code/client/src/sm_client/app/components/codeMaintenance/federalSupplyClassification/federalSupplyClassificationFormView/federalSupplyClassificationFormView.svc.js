// LINT_TAG 4DCD0809C71E79EAB555B521C110A38B29445941DCCFF02E14AF661FA048108
'use strict';

class federalSupplyClassificationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new federalSupplyClassificationFormViewService( dataService );
    }
}

federalSupplyClassificationFormViewService.factory.$inject = [ 'dataService' ];
export default federalSupplyClassificationFormViewService;

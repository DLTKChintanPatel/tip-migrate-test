// LINT_TAG 218B98F7FCBF6258E4BAB6EC8F462D052B43F6715708F78FBF44A984498E71B4
'use strict';

class itemMasterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new itemMasterListService( dataService );
    }
}

itemMasterListService.factory.$inject = [ 'dataService' ];
export default itemMasterListService;

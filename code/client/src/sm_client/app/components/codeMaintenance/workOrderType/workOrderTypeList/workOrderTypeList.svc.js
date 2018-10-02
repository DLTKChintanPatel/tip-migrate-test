// LINT_TAG CD8B4A8A99E7E99B5234ECFDCEA482B4C14CB3E209158B7CF1E87EFDA3DB0AB2
'use strict';

class workOrderTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new workOrderTypeListService( dataService );
    }
}

workOrderTypeListService.factory.$inject = [ 'dataService' ];
export default workOrderTypeListService;
// LINT_TAG 80D4060B53B1DDA93219B2FBE43F8229CFA82BE284F552FA4D193C29E11271B4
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
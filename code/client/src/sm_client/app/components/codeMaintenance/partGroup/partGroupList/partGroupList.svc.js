// LINT_TAG 39D7905B8DE40D2925EC2D7CEA61DCFFAA731B1F44E98793C8702B8FC98490FB
'use strict';

class partGroupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupListService( dataService );
    }
}

partGroupListService.factory.$inject = [ 'dataService' ];
export default partGroupListService;

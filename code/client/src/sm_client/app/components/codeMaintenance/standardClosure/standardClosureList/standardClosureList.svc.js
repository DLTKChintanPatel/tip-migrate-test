// LINT_TAG ED94BCC717782BE148CB48C8E24A4D0DE214A48CE41C4B6BE7A97686D3FEFAC6
'use strict';

class standardClosureListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new standardClosureListService( dataService );
    }
}

standardClosureListService.factory.$inject = [ 'dataService' ];
export default standardClosureListService;
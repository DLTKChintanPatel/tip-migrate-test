// LINT_TAG 6152A517AC314D002DF6F161AC485CD78BFFC0C9EA64F5CF3AA2541883281F3D
'use strict';

class tmClassService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmClassService( dataService );
    }
}

tmClassService.factory.$inject = [ 'dataService' ];
export default tmClassService;

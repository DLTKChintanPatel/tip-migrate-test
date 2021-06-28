// LINT_TAG 6808A44C538A0B957FB99A0D7203D4EFC0E7F9EB8CB981514E3ECCF95EEB50DE
'use strict';

class CharManagementService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new CharManagementService( dataService );
    }
}

CharManagementService.factory.$inject = [ 'dataService' ];
export default CharManagementService;

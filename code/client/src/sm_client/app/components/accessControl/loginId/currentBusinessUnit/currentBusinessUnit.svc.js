// LINT_TAG 6C22A30958A80082C38C25D0D3C493BC7BF06FB93BCF343F81682AB73A9D8B
'use strict';

class currentBusinessUnitService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        return new currentBusinessUnitService( dataService );
    }
}

currentBusinessUnitService.factory.$inject = [ 'dataService' ];
export default currentBusinessUnitService;

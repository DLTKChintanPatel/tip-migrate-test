// LINT_TAG CAB697B7A8D6C2A47571252A1AF19F20EE4650F6B0689A485065094196159BA7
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

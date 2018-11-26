// LINT_TAG C7E60CE566040AD9F2B1B331B8C53F39F7C2D5F0B3D6A75D7AA8F0802B6E3F25
'use strict';

class repairListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairListService( dataService );
    }
}

repairListService.factory.$inject = [ 'dataService' ];
export default repairListService;

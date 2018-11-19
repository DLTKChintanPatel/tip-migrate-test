// LINT_TAG DB3D5D51CF91F21908AE32F374C8259126F0D892D5D8FF833EDCA5A0FEAAFEDA
'use strict';

class RiParametersService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new RiParametersService( dataService );
    }
}

RiParametersService.factory.$inject = [ 'dataService' ];
export default RiParametersService;
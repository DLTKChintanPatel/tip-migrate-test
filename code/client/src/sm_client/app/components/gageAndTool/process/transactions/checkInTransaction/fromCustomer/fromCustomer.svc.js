// LINT_TAG 841FF3D90B5C16D15F5E3C3AEDFC6B04334E0E2598264CF5376FC312A0FEAC06
'use strict';

class FromCustomer {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new FromCustomer( dataService );
    }
}

FromCustomer.factory.$inject = [ 'dataService' ];
export default FromCustomer;

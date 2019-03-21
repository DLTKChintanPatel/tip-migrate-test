// LINT_TAG D7FAF7AEBC474C67C982C4FE199FA693D79524ABFB39B5C7739FABC4C442E84D
'use strict';

class snParamsDeviceApprService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new snParamsDeviceApprService( dataService );
    }
}

snParamsDeviceApprService.factory.$inject = [ 'dataService' ];
export default snParamsDeviceApprService;

// LINT_TAG FCE61FFC2198585C36AE3229E494D3D2AF8F07ACB1063526412F4F4F18D52472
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

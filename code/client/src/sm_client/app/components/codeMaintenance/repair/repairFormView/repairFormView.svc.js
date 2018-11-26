// LINT_TAG 23E67265206D6BD7A30C76887EBE2EA41AAC7FDAA5346E61859692BD3D4D2936
'use strict';

class repairFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairFormViewService( dataService );
    }
}

repairFormViewService.factory.$inject = [ 'dataService' ];
export default repairFormViewService;

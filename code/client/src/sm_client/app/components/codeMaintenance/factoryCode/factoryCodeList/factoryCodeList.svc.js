// LINT_TAG EA209381AB4974EE328A12627E48D7963ABE3D086C545B6A7ACDDF14DF175D8A
'use strict';

class factoryCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new factoryCodeListService( dataService );
    }
}

factoryCodeListService.factory.$inject = [ 'dataService' ];
export default factoryCodeListService;

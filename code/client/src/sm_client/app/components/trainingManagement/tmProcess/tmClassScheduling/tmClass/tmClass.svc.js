// LINT_TAG 2F3C022F3F2A5DB620FB9E5DFD1691B4AC7FEF6686DABA94D4DFEA81DA2C51FF
'use strict';

class tmClassService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmClassService( dataService );
    }
}

tmClassService.factory.$inject = [ 'dataService' ];
export default tmClassService;

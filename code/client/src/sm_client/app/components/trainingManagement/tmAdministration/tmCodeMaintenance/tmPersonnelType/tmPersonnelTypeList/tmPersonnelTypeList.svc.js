// LINT_TAG 254F2A759DE29820870AF86A70346B93B452512A45D6E16B64FF7C6F729C0D7B
'use strict';

class tmPersonnelTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmPersonnelTypeListService( dataService );
    }
}

tmPersonnelTypeListService.factory.$inject = [ 'dataService' ];
export default tmPersonnelTypeListService;
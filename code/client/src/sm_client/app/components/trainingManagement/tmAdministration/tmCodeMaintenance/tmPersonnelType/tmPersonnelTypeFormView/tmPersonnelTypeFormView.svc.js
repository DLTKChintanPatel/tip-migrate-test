// LINT_TAG A72FC5A0DB2931173F5ED53D2951251BD6BC1BAED77BEC41BD8104A6987EDECA
'use strict';

class tmPersonnelTypeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmPersonnelTypeFormViewService( dataService );
    }
}

tmPersonnelTypeFormViewService.factory.$inject = [ 'dataService' ];
export default tmPersonnelTypeFormViewService;

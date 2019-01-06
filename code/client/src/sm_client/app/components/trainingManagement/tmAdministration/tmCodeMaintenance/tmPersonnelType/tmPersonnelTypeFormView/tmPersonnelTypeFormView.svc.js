// LINT_TAG 38DD6AA6B95E6A71F1B3ACB8704ADACE39734D582AEF86E8AA4967C58E8244CC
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

// LINT_TAG 5AD017CF8A108C7721BF03469EBDB3F55127BE1BE35CBB279BF064F47460CF5D
'use strict';
class gtMasterGridViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new gtMasterGridViewService( dataService );
    }
}
gtMasterGridViewService.factory.$inject = [ 'dataService' ];
export default gtMasterGridViewService;
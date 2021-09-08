// LINT_TAG 266364119AE8D0171271FCE4E0DAA62B5DB2AEEFEF31AEDAE771478EF65E431A
'use strict';

class ChangeDispositionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveUpdateChangeDisposition(params) {
        return this.dataService.saveUpdateChangeDisposition(params).then(data => data.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChangeDispositionService( dataService );
    }
}

ChangeDispositionService.factory.$inject = [ 'dataService' ];
export default ChangeDispositionService;
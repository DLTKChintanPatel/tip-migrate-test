// LINT_TAG 266364119AE8D0171271FCE4E0DAA62B5DB2AEEFEF31AEDAE771478EF65E431A
'use strict';

class ChangePriorityService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveUpdateChangePriority(params) {
        return this.dataService.saveUpdateChangePriority(params).then(data => data.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChangePriorityService( dataService );
    }
}

ChangePriorityService.factory.$inject = [ 'dataService' ];
export default ChangePriorityService;
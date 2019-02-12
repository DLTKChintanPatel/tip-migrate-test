// LINT_TAG C9A65642F5A7BB4257412111841FA492233B091C55A91B7BD542F472005398B1
'use strict';

class AcWorkDayFormService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveWorkDay(params) {
        return this.dataService.saveWorkDay(params).then(result => result.data);
    }

    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AcWorkDayFormService( dataService );
    }
}

AcWorkDayFormService.factory.$inject = [ 'dataService' ];
export default AcWorkDayFormService;
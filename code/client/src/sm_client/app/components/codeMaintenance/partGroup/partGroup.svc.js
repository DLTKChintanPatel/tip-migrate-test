// LINT_TAG 49A4EB4F6F3EC98840E4EAC26E72583D4ED89AD335917B3C11474F4FA64EBE9B
'use strict';

class PartGroupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PartGroupService( dataService );
    }
}

PartGroupService.factory.$inject = [ 'dataService' ];
export default PartGroupService;

// LINT_TAG C019B6C420A62ACCC9D5750C3CDC462BB444FE8064C1072715F481275EC33F8E
'use strict';

class TmPersonnelTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TmPersonnelTypeService( dataService );
    }
}

TmPersonnelTypeService.factory.$inject = [ 'dataService' ];
export default TmPersonnelTypeService;
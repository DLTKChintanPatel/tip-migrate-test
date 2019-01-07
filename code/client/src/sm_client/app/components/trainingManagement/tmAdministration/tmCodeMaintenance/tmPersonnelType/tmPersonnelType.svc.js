// LINT_TAG B53B3864A0DCA9B7603620F1A04945E7216D4CBA53347F903F07120BC5468154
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
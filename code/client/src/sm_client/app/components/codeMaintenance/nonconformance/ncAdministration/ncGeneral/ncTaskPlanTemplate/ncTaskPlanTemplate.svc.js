// LINT_TAG D943ADDE974B6DF7EAA0DD1A340B28448A189F366CA13EE50FCC012883DCD96E
'use strict';

class NcTaskPlanTemplateService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcTaskPlanTemplateService( dataService );
    }
}

NcTaskPlanTemplateService.factory.$inject = [ 'dataService' ];
export default NcTaskPlanTemplateService;

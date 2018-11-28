// LINT_TAG 9F35B9951E0049698CF175F948142C3A967C3D160478B6E6F0FDA784B5CF087C
'use strict';

class DMTaskPlanTemplateService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DMTaskPlanTemplateService( dataService );
    }
}

DMTaskPlanTemplateService.factory.$inject = [ 'dataService' ];
export default DMTaskPlanTemplateService;

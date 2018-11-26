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

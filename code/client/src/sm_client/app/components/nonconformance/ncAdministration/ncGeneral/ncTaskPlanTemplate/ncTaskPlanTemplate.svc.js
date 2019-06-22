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

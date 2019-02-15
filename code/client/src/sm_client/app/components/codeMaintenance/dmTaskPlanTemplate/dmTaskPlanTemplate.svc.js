// LINT_TAG 248A180A9AB00F8034414A35B50CF1EE5371977EC58D69EA5C807A40B2900860
'use strict';

class DMTaskPlanTemplateService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateGTaskPlanTemplateUpper(params).then(result => result.data);
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DMTaskPlanTemplateService( dataService );
    }
}

DMTaskPlanTemplateService.factory.$inject = [ 'dataService' ];
export default DMTaskPlanTemplateService;

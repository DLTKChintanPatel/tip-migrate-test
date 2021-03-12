// LINT_TAG B313050F662136D68058EC0E5F07C2FD503312B4975E6BB1A79D53F34C44AE57
'use strict';

class FMETaskPlanTemplateService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateFmeTaskPlanTemplateUpper(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FMETaskPlanTemplateService( dataService );
    }
}

FMETaskPlanTemplateService.factory.$inject = [ 'dataService' ];
export default FMETaskPlanTemplateService;

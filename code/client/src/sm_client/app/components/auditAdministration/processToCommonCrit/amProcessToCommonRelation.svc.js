// LINT_TAG AFE403D55971AB7F98A7029621C12B6255CC22D98C02B20EE3FFB11F94A3A4D5
'use strict';

class ProcessToCommonRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProcessToCommonRelationService( dataService );
    }
}

ProcessToCommonRelationService.factory.$inject = [ 'dataService' ];
export default ProcessToCommonRelationService;

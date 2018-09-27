// LINT_TAG 309C050A1BD8F50ECF2B16E73F45CAA11DCE1FE4A938CCC9A0345F00BF134168
'use strict';

class WorkOrderTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new WorkOrderTypeService( dataService );
    }
}

WorkOrderTypeService.factory.$inject = [ 'dataService' ];
export default WorkOrderTypeService;
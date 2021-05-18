// LINT_TAG 2D515C57E4795068EC20169184778DF77DAB489F96E7174FE4611DF43426A846
'use strict';

class DetectionControlService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DetectionControlService( dataService );
    }
}

DetectionControlService.factory.$inject = [ 'dataService' ];
export default DetectionControlService;
// LINT_TAG 6CC47773209BDC45C339C8213000546D67FFC65549104A9202BAB582F2212AA5
'use strict';

class InspectionLevelFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new InspectionLevelFormViewService( dataService );
    }
}

InspectionLevelFormViewService.factory.$inject = [ 'dataService' ];
export default InspectionLevelFormViewService;

// LINT_TAG 7121F54987648A0EEEA1BC8C95A1B9256BAF8A029F80EBD5DB613D4D7C543253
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

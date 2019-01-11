// LINT_TAG 4CF314E9C99F69497CB41E912234EEDFD41B77B01C120DD2ED64397CFFBF36CF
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

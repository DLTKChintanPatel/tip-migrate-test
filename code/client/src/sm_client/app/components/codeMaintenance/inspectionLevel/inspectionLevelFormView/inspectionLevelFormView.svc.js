// LINT_TAG F570AEBB457F2D45058065820B649DF9E4C7A2E45012AA397FE91AE66FF77416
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

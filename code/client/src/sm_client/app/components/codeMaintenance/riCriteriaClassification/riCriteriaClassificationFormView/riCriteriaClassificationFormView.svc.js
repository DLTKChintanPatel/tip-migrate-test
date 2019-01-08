// LINT_TAG 23A4AB7742F59E61E81B02F6A78779CDC3E0CBED33C521258BAB14E1996711AC
'use strict';

class RiCriteriaClassificationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new RiCriteriaClassificationFormViewService( dataService );
    }
}

RiCriteriaClassificationFormViewService.factory.$inject = [ 'dataService' ];
export default RiCriteriaClassificationFormViewService;

'use strict';

class surveyApprovalQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new surveyApprovalQueryService( dataService );
    }
}

surveyApprovalQueryService.factory.$inject = [ 'dataService' ];
export default surveyApprovalQueryService;
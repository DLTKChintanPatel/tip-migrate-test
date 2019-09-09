'use strict';

class surveyApprovalListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new surveyApprovalListService( dataService );
    }
}

surveyApprovalListService.factory.$inject = [ 'dataService' ];
export default surveyApprovalListService;
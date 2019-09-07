'use strict';

class surveyApprovalFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new surveyApprovalFormViewService( dataService );
    }
}

surveyApprovalFormViewService.factory.$inject = [ 'dataService' ];
export default surveyApprovalFormViewService;

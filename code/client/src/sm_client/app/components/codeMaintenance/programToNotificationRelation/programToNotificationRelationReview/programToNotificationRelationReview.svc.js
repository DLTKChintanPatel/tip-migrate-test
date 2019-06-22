// LINT_TAG FB87E9668ACE12FF179305038979F16B131AEDC402229F6A8125C55E521D1E94
'use strict';

class programToNotificationRelationReviewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new programToNotificationRelationReviewService( dataService );
    }
}

programToNotificationRelationReviewService.factory.$inject = [ 'dataService' ];
export default programToNotificationRelationReviewService;

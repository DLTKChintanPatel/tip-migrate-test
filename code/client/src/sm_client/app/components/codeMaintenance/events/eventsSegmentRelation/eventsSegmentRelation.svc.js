// LINT_TAG E1AE34D54E3FD8AB3445923C0EE64C0D07AD48635DC078F03192814B887F6176
'use strict';

class eventsSegmentRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getAlternatePartListForEvents(request) {
        return this.dataService.getAlternatePartListForEvents(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new eventsSegmentRelationService( dataService );
    }
}

eventsSegmentRelationService.factory.$inject = [ 'dataService' ];
export default eventsSegmentRelationService;

// LINT_TAG D65D6790EF993CC6989C3FDA08EE754D0364C31B30CF7901A9B25B0D2A0EB3A2
'use strict';

class eventsPartNumberRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getAlternatePartListForEvents(request) {
        return this.dataService.getAlternatePartListForEvents(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new eventsPartNumberRelationService( dataService );
    }
}

eventsPartNumberRelationService.factory.$inject = [ 'dataService' ];
export default eventsPartNumberRelationService;

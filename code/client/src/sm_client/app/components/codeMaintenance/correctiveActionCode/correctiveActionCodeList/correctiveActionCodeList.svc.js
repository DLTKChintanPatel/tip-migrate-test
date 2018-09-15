// LINT_TAG C7C4D8F0829539FA8930C623C2E271443ACA917E38F839F0F0E27B0C64610F03
'use strict';

class correctiveActionCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new correctiveActionCodeListService( dataService );
    }
}

correctiveActionCodeListService.factory.$inject = [ 'dataService' ];
export default correctiveActionCodeListService;
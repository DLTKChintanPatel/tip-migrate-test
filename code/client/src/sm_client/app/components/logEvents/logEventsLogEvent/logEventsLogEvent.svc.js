// LINT_TAG 6897D2B58FEFB628C2BE7F216E2B73DA2ACAB48A82483FE3CF2C5F3E8D775775
'use strict';

class logEventsLogEventService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new logEventsLogEventService( dataService );
    }
}

logEventsLogEventService.factory.$inject = [ 'dataService' ];
export default logEventsLogEventService;
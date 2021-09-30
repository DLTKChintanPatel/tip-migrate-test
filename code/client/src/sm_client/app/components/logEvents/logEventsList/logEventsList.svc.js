// LINT_TAG 1CE727958BD593CA70A478E7742C7B456E7324CCE0551C1E951B9D6B7D860CF
'use strict';

class logEventsListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new logEventsListService( dataService );
    }
}

logEventsListService.factory.$inject = [ 'dataService' ];
export default logEventsListService;
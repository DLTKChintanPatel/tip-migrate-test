// LINT_TAG FDDA32E5C92EF73ADD3DF1F936E76BF3B161F476CD0A8EDB631D1A517A4DFCF9
'use strict';

class tmTrainingMethodQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmTrainingMethodQueryService( dataService );
    }
}

tmTrainingMethodQueryService.factory.$inject = [ 'dataService' ];
export default tmTrainingMethodQueryService;
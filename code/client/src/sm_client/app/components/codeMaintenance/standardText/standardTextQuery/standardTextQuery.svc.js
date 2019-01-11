// LINT_TAG E077C997E50B13D192FD802C2C41A269393491F7DC5531AB706E09C7A39D433F
'use strict';

class StandardTextQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getStandardTextList(params) {
        return this.dataService.getStandardTextList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new StandardTextQueryService( dataService );
    }
}

StandardTextQueryService.factory.$inject = [ 'dataService' ];
export default StandardTextQueryService;
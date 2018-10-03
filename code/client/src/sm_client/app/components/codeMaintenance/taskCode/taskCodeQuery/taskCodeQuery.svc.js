// LINT_TAG 344F451070BB9CD52AC905F4ACCDDAF4C48FB26FC694046BA5E6A3540CFBF8BB
'use strict';

class taskCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new taskCodeQueryService( dataService );
    }
}

taskCodeQueryService.factory.$inject = [ 'dataService' ];
export default taskCodeQueryService;
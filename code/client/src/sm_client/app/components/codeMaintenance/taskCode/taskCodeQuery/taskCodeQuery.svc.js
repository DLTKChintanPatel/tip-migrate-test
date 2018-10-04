// LINT_TAG 5578813452B7ACE779EBBB74E5D98885AD07291352D7B5846375BB36750FA055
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
// LINT_TAG D401FFEAD2587FC327005C7AC1010A1B262910C86AA9430F015A840043E034FC
'use strict';

class procedureCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new procedureCodeQueryService( dataService );
    }
}

procedureCodeQueryService.factory.$inject = [ 'dataService' ];
export default procedureCodeQueryService;

// LINT_TAG 5FAAE89882B886CFCF25E9701FCD3EE331DC4111BBADBF74FC5516322D38563C
'use strict';

class defectLocationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectLocationFormViewService( dataService );
    }
}

defectLocationFormViewService.factory.$inject = [ 'dataService' ];
export default defectLocationFormViewService;

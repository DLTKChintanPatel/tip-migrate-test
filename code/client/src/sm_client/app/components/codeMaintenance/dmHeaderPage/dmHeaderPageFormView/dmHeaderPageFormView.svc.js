// LINT_TAG 91E62B1C78F803A599D79C06340452705C8476424DF0BD663E26267AA519C3E9
'use strict';

class dmHeaderPageFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmHeaderPageFormViewService( dataService );
    }
}

dmHeaderPageFormViewService.factory.$inject = [ 'dataService' ];
export default dmHeaderPageFormViewService;

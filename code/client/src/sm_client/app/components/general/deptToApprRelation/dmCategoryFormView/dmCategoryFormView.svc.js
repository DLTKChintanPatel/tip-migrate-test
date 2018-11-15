// LINT_TAG B80A0B280D6E8CBCBBEFC4E82D7F912D7EEC94854C30C88D93C29E6B088A8A50
'use strict';

class dmCategoryFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmCategoryFormViewService( dataService );
    }
}

dmCategoryFormViewService.factory.$inject = [ 'dataService' ];
export default dmCategoryFormViewService;

// LINT_TAG 65EDD851CE279E79A2CB0581DAF4E37776360B2E10236BF65D1AA4BCE4D0CA42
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

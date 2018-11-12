// LINT_TAG 938F3D6898A4F09BA00763B77CCB0D8C04ACAB436F9652FF35E6A6EC964EFA9D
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

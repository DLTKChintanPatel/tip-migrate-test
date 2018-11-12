// LINT_TAG 6080D1D1A2D1D1AEEE8CC4A48BBA9E64C7783812A6B7C572A3CA9214A717A9E0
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

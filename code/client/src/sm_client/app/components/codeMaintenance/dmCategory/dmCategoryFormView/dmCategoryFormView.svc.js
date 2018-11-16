// LINT_TAG C11D9810D595BE6FCBCC6F0AA1BFCD59E22944FAE3D149E9B196BDFB43B6D296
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

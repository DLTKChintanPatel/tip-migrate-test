// LINT_TAG 3B8A5D4E3565C9F0FBC2A1C7627647903C0B2308FC1F150C7E0ACD1149E0890F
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

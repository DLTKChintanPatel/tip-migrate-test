// LINT_TAG 5F87DC681D6C094B89DBCB1D27F960E201A5D62F7BD4793D2D0D628DCA4D24CD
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

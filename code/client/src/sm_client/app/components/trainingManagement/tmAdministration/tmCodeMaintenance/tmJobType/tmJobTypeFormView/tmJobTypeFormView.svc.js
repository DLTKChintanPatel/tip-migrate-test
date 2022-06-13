// LINT_TAG B3896B0BFBEAFC705F035315F3811A28780418E6A82C5B3E302BAB662E4523A
'use strict';

class mdCategoryFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new mdCategoryFormViewService( dataService );
    }
}

mdCategoryFormViewService.factory.$inject = [ 'dataService' ];
export default mdCategoryFormViewService;

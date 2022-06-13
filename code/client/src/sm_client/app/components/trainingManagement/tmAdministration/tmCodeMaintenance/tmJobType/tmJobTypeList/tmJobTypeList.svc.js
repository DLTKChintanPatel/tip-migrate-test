// LINT_TAG 3AB3033F1579A5C14FD72D3AB56932EDFD635712B25314BC702E1C49E6117B0B
'use strict';

class mdCategoryListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new mdCategoryListService( dataService );
    }
}

mdCategoryListService.factory.$inject = [ 'dataService' ];
export default mdCategoryListService;
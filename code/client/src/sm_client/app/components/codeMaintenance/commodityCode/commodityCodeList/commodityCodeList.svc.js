// LINT_TAG 2D9A1C680D568A1BED604557616F5A376B9F07170BDDDEB6AC551AF58CE01F36
'use strict';

class commodityCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeListService( dataService );
    }
}

commodityCodeListService.factory.$inject = [ 'dataService' ];
export default commodityCodeListService;

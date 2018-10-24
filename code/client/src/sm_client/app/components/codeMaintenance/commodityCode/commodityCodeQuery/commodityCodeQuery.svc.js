// LINT_TAG 59E89D1A72ECD1DCFE65BCBBF842DC2DBC6C530C23E89E8E88022EC9DBE1534D
'use strict';

class commodityCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeQueryService( dataService );
    }
}

commodityCodeQueryService.factory.$inject = [ 'dataService' ];
export default commodityCodeQueryService;

// LINT_TAG E7110602EAC7C9BB6E3DC3911DEB27C6B75324631D4E4D16F974C8A84944786B
'use strict';

class productSubgroupQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new productSubgroupQueryService( dataService );
    }
}

productSubgroupQueryService.factory.$inject = [ 'dataService' ];
export default productSubgroupQueryService;

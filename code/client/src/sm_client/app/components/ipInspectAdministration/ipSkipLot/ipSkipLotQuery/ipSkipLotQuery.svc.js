// LINT_TAG 5518BD5B55B583BE73B18CBC11FB43FE54CAF84B33BD8B580B5C1FFF23EBEB6E
'use strict';

class IpSkipLotQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new IpSkipLotQueryService( dataService );
    }
}

IpSkipLotQueryService.factory.$inject = [ 'dataService' ];
export default IpSkipLotQueryService;

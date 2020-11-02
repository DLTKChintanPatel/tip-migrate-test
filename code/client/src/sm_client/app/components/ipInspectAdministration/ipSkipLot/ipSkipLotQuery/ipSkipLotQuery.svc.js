// LINT_TAG 1E67568AE0DA3B5C5BEA4587D9B5D2D2E6059D55E530D5AC39E5A4E7D0239997
'use strict';

class IpSkipLotQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new IpSkipLotQueryService( dataService );
    }

    getIpSkipLotList(params) {
        return this.dataService.getIpSkipLotList(params).then(result => result.data);
    }
}

IpSkipLotQueryService.factory.$inject = [ 'dataService' ];
export default IpSkipLotQueryService;

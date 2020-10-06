// LINT_TAG D11B5125F530304D596B97173C76B26DA8C29D415BD3B19C7FE28029B51E4855
'use strict';

class LetterDistributionQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getLetterDistributionList(params) {
        return this.dataService.getSrLetterDistributionList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new LetterDistributionQueryService( dataService );
    }
}

LetterDistributionQueryService.factory.$inject = [ 'dataService' ];
export default LetterDistributionQueryService;
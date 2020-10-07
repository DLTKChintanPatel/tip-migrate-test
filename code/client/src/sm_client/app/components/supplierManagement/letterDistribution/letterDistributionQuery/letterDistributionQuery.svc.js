// LINT_TAG A0ACB90BA7086E4E89B1E149D23606690F9B3A6749704DDA0A1E8844C8EF195D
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
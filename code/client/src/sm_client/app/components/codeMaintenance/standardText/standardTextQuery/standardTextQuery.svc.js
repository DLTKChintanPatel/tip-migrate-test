// LINT_TAG F4504954C54D5D9B985393DF622EBE7541ED75E44CBB18C9E5C51D8582F10CE9
'use strict';

class StandardTextQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getStandardTextList(params) {
        return this.dataService.getStandardTextList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new StandardTextQueryService( dataService );
    }
}

StandardTextQueryService.factory.$inject = [ 'dataService' ];
export default StandardTextQueryService;
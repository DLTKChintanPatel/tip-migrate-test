// LINT_TAG E1D7921181643BE416999C3136BDB81384A5438627061E82750D3B4BA94E2A78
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
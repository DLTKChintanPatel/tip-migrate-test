// LINT_TAG 7C587C8EF298FC31218EE5CE221FD5263C6A76972D0A2455DFCB8211470A96A9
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
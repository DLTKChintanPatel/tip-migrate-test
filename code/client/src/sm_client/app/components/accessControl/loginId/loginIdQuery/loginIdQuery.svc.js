// LINT_TAG FEA44D74BA46E95DCC4B6CE62FFFB6FFC707BC48FA107FA3DB4A0ACB2AA3CF1F
'use strict';

class loginIdQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSpecificInstructionQueryResult(params) {
        return this.dataService.getLoginIdQueryResult(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new loginIdQueryService( dataService );
    }
}

loginIdQueryService.factory.$inject = [ 'dataService' ];
export default loginIdQueryService;

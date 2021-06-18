// LINT_TAG 14986578F107932C4D20CC09C1E8227EEFB1134DFC2B2EFD6E34CC2A31709F4C
'use strict';

class LoginIdService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateLoginId( params ) {
        return this.dataService.saveOrUpdateLoginId(params).then(result => result.data);
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    getLoginIdQueryResult(params) {
        return this.dataService.getLoginIdQueryResult(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new LoginIdService( dataService );
    }
}

LoginIdService.factory.$inject = [ 'dataService' ];
export default LoginIdService;

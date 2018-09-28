// LINT_TAG 3894DDB10A37AF89F06F902BBF6684384AC167A25AC5FD99FE0D2239F593F7CC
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

    static factory ( dataService ) {
        return new LoginIdService( dataService );
    }
}

LoginIdService.factory.$inject = [ 'dataService' ];
export default LoginIdService;

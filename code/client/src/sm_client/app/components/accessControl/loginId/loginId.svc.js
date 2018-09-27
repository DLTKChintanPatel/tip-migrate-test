// LINT_TAG C648F0ACA92FF960CF70BEE4FB2F761A8BB683156B26B61CC15376B74000310F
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

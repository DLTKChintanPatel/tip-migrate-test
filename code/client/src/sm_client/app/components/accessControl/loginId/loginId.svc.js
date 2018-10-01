// LINT_TAG 4FF4FA517D9101EF792D026A78C7915C11E43AE48E4A1CB3DE51E0592B94CF93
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

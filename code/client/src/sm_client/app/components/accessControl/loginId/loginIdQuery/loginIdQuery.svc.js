// LINT_TAG 7F4D1BEC9C5590C3919F194CC8F94CF6FA5ABD2C844F25897029D5DF37EC9948
'use strict';

class loginIdQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new loginIdQueryService( dataService );
    }
}

loginIdQueryService.factory.$inject = [ 'dataService' ];
export default loginIdQueryService;

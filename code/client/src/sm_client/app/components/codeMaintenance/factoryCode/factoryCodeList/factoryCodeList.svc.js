// LINT_TAG 495A5BCCB072B22EA6C103998E93087D09C81B2F6E9814B8400AD525503E4C3F
'use strict';

class factoryCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new factoryCodeListService( dataService );
    }
}

factoryCodeListService.factory.$inject = [ 'dataService' ];
export default factoryCodeListService;

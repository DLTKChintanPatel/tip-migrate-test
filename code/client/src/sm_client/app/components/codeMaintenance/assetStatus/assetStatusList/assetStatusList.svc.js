// LINT_TAG 86A7B3F948866D6C953596F7F8AF14AB1679B0AABC11A86A66012C97E100DE88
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

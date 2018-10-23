// LINT_TAG CEF3F931AC320661245DF78784C51BB73A3625810673459DBB46B88EF243D2E8
'use strict';

class commodityCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeFormViewService( dataService );
    }
}

commodityCodeFormViewService.factory.$inject = [ 'dataService' ];
export default commodityCodeFormViewService;

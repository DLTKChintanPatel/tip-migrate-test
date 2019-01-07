// LINT_TAG DD531DD979F16961C7FE3A2F9FA5798073947FB8BC50B0EA69BAE8BF7886C0DB
'use strict';

class tmRoomSetupFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmRoomSetupFormViewService( dataService );
    }
}

tmRoomSetupFormViewService.factory.$inject = [ 'dataService' ];
export default tmRoomSetupFormViewService;

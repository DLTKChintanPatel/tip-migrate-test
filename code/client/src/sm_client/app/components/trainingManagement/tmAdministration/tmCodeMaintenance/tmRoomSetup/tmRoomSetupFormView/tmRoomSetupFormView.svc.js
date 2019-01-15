// LINT_TAG 85DC81FD60065C7289943EC7D3E36638948D88DC9A09CD4DE6A35A366D2D64E5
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

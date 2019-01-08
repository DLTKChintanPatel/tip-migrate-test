// LINT_TAG 5AAE401597F1A6699795DD95E66E7B8D0B801CA61470BDE2B09B0350EE9E409E
'use strict';

class tmRoomSetupQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmRoomSetupQueryService( dataService );
    }
}

tmRoomSetupQueryService.factory.$inject = [ 'dataService' ];
export default tmRoomSetupQueryService;
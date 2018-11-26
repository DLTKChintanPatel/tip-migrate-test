// LINT_TAG 5364628945DBBDE83CC7D02C7F0F03941B498D8B0DBD0791CDCA4C64960EB3E5
'use strict';

class repairQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairQueryService( dataService );
    }
}

repairQueryService.factory.$inject = [ 'dataService' ];
export default repairQueryService;

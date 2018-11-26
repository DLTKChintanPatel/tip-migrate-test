// LINT_TAG AB772D9FBD58D6C4BA33E52049CC87C0C77268A221E5DF56B10AE6262FEDD2CA
'use strict';

class stockRoomLocationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new stockRoomLocationListService( dataService );
    }
}

stockRoomLocationListService.factory.$inject = [ 'dataService' ];
export default stockRoomLocationListService;

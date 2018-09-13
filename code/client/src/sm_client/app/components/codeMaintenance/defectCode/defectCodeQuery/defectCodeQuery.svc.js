// LINT_TAG F1799454F6F089CFF092896AAEF61594F0E46A1E9E36CDB0409CE4F5774FB78E
'use strict';

class defectCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeQueryService( dataService );
    }
}

defectCodeQueryService.factory.$inject = [ 'dataService' ];
export default defectCodeQueryService;
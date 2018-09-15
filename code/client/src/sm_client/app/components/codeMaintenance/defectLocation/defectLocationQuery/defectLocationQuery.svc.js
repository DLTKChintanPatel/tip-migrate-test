// LINT_TAG 908E795E7D3BCCE4825F8773380C49990BC19ECDCAF3E535616D13C1F8A04D3C
'use strict';

class defectLocationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectLocationQueryService( dataService );
    }
}

defectLocationQueryService.factory.$inject = [ 'dataService' ];
export default defectLocationQueryService;
// LINT_TAG 18DDDCF5DA6C820D427C3BF279FC6B1FF7EB9684B2D2A1DB5ECFDB779C04EBBE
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
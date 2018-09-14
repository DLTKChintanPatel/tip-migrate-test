// LINT_TAG 644B053C2480D2305EDC1D3F37719EB9212ACC22B66EF569CE62D316FA88156
'use strict';

class defectLocationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectLocationFormViewService( dataService );
    }
}

defectLocationFormViewService.factory.$inject = [ 'dataService' ];
export default defectLocationFormViewService;

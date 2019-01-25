// LINT_TAG EBC448E9C43D0592EC1F4406DF37F24CAADA1BB2B40D74B81E393355EDF492CE
'use strict';

class tmClassService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmClassService( dataService );
    }
}

tmClassService.factory.$inject = [ 'dataService' ];
export default tmClassService;

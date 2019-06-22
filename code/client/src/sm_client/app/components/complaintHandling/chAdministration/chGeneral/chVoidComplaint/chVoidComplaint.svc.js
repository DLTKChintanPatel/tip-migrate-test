// LINT_TAG 9FF0414ECCAD1D7C92DE486785A0C027AF19BF9E25F6126F5DBBBB9356BB96B5
'use strict';

class ChVoidComplaintService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ChVoidComplaintService( dataService );
    }
}

ChVoidComplaintService.factory.$inject = [ 'dataService' ];
export default ChVoidComplaintService;
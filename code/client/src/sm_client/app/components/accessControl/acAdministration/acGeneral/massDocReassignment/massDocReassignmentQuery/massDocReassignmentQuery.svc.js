// LINT_TAG EF72513701075143E6CC08BB6ECAD67C54131011CE0C7E0BF3C36B8C7B641BC3
'use strict';

class massDocReassignmentQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMassDocReassignmentQueryList(request){
        return this.dataService.getMassDocReassignmentQueryList(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new massDocReassignmentQueryService( dataService );
    }
}

massDocReassignmentQueryService.factory.$inject = [ 'dataService' ];
export default massDocReassignmentQueryService;

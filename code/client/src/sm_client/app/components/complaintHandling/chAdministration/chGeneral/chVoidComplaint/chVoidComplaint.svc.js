// LINT_TAG 93F96A8BDCDC72226C94762202F8A22E92A8409987668009DE8382FA80E89E42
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
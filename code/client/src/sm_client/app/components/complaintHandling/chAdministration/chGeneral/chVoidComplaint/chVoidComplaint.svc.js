// LINT_TAG 4117D153B743E83CF01678BE3F938DE72EA9B87D470C57FEECC4B056278512DC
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
// LINT_TAG BDC52C9ED7BEDD1135E785EC30EF618A48497B797854CDF2D5F84DF01B0022E6
'use strict';

class tmTrainingMethodFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmTrainingMethodFormViewService( dataService );
    }
}

tmTrainingMethodFormViewService.factory.$inject = [ 'dataService' ];
export default tmTrainingMethodFormViewService;

// LINT_TAG 488CAC222B80C457FC2D5334A5804882BC63658319C2B6630B98F228E7C3DB8B
'use strict';

class tmTrainingTypeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmTrainingTypeFormViewService( dataService );
    }
}

tmTrainingTypeFormViewService.factory.$inject = [ 'dataService' ];
export default tmTrainingTypeFormViewService;

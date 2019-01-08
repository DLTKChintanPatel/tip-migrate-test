// LINT_TAG F0D92A8434B4244796147D024627407846372E8530A3BF3370A404E9D1E0C5C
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

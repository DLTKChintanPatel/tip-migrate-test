// LINT_TAG 294E83FF1BD9FDC6FAF272910F7A3D6B86137A7CC61E43D80118F98A62285151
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

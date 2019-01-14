// LINT_TAG 50CEC109726C3A367B1F37A2B31486C219AE26CBFD78540A1B2AEC8CC10111B4
'use strict';

class dmHeaderPageFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmHeaderPageFormViewService( dataService );
    }
}

dmHeaderPageFormViewService.factory.$inject = [ 'dataService' ];
export default dmHeaderPageFormViewService;

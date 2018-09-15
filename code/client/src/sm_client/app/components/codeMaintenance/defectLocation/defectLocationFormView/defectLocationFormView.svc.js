// LINT_TAG 44A1419C16ED7793C9FDAFA00E8106A3C9257A8DCED16EC14457E8AFDDFC99CB
'use strict';

class defectLocationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectLocationFormViewService( dataService );
    }
}

defectLocationFormViewService.factory.$inject = [ 'dataService' ];
export default defectLocationFormViewService;

// LINT_TAG 7A3F6C8DF843DF2F8BE9A8ADDCDDE4C55F531CD9E6DE5771F12C5EFE4C7F8809
'use strict';

class defectCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeFormViewService( dataService );
    }
}

defectCodeFormViewService.factory.$inject = [ 'dataService' ];
export default defectCodeFormViewService;

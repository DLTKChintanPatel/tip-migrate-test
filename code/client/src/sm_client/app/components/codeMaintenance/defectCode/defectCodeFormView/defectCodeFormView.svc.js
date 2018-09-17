// LINT_TAG EE9AFAB2AF213764A26829CD969BDD0255E5F27EBAECC70DA16B0B2346EC1A9D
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

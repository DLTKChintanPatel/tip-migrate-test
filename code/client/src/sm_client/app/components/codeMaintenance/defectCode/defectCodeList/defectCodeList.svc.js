// LINT_TAG DE4E2827589CBB77C0DA9FA0E4D5C80D2BC6A8E7951C486D60CED80D9B27B73
'use strict';

class defectCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeListService( dataService );
    }
}

defectCodeListService.factory.$inject = [ 'dataService' ];
export default defectCodeListService;
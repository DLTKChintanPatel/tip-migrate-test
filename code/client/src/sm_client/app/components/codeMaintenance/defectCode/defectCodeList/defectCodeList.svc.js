// LINT_TAG 439ADC5D72FF36A2FCC29BCF5A0AD636CC5A481F5F12FA0B8C7854EEBC835EF0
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
// LINT_TAG AA74383C718643F0190833238073532337C0C08A71571F1DACD7CB642025E7AE
'use strict';

class defectCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeQueryService( dataService );
    }
}

defectCodeQueryService.factory.$inject = [ 'dataService' ];
export default defectCodeQueryService;
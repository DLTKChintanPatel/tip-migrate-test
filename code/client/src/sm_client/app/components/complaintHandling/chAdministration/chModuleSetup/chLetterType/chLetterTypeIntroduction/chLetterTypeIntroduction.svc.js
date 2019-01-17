// LINT_TAG 547EEE9F63E7EA5BCDB4BF0A29190376A90B5B0238139297C2A1E45AB0D7DF4D
'use strict';

class ChLetterTypeIntroductionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ChLetterTypeIntroductionService( dataService );
    }
}

ChLetterTypeIntroductionService.factory.$inject = [ 'dataService' ];
export default ChLetterTypeIntroductionService;

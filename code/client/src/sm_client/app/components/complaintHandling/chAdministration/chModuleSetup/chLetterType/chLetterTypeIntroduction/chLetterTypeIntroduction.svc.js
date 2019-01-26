// LINT_TAG A36FFE164678D6670DF8B741059FB0F8A5AF2442C3E5DCD3D27599154BFC8A3E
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

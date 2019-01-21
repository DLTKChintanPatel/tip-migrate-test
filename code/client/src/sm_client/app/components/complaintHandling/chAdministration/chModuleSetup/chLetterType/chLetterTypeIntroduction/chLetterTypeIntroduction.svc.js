// LINT_TAG B367ED54FBB1FBB2A81660F6E25CFDB6B51C751952E44B5017EC95DD03F2C50B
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

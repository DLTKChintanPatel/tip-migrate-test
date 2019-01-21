// LINT_TAG 87E94016948468147767E7C3F4700533F27FC585E42B8AE257D5CF9B6C3AE4A4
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

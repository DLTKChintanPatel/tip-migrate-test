// LINT_TAG 3CFE1E1B4253F494CEA658C94A27EFDE7B33A68624FD512019FB0E96396C87F2
'use strict';

class ChLetterTypeClosingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ChLetterTypeClosingService( dataService );
    }
}

ChLetterTypeClosingService.factory.$inject = [ 'dataService' ];
export default ChLetterTypeClosingService;

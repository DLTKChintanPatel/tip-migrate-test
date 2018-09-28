// LINT_TAG 84DA3C1FF46F969F6B92EEA499C2A77722AD868A61CFF3B0F810671D47216F57
'use strict';

class programCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeListService( dataService );
    }
}

programCodeListService.factory.$inject = [ 'dataService' ];
export default programCodeListService;
// LINT_TAG 363B73315653BBD0617D651637FEDA473D723D7B203200CD8DA64D401A99C15C
'use strict';

class tmPersonnelTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmPersonnelTypeListService( dataService );
    }
}

tmPersonnelTypeListService.factory.$inject = [ 'dataService' ];
export default tmPersonnelTypeListService;
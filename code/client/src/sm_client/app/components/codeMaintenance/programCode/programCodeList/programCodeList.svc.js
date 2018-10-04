// LINT_TAG 80DA639C5A0A44370F9BEA33BC9507C4F900BF8ED5A3F249D8722D4FA5A2C913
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
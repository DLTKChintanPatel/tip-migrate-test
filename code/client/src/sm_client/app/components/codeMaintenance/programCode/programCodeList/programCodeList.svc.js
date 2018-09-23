// LINT_TAG 3D9714B4310F5853A31290A31A3A3AD3AB4B64F38976134D353A543455683045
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
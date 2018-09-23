// LINT_TAG 9251D101EF363D29212EBE029442D1514346B7E5975ABEDEBECF31A3A8072CFA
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
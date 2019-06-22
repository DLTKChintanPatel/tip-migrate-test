// LINT_TAG 79B1FEAF23500DA5C96172C349AC8A342D6776CDC17B111910EF71A7834404C5
'use strict';

class intervalTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new intervalTypeListService( dataService );
    }
}

intervalTypeListService.factory.$inject = [ 'dataService' ];
export default intervalTypeListService;

// LINT_TAG 7E513B469ED12E18AF43039839A5F24C9B57C5A12B0B020C6200B28DA2227797
'use strict';

class dmHeaderPageListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmHeaderPageListService( dataService );
    }
}

dmHeaderPageListService.factory.$inject = [ 'dataService' ];
export default dmHeaderPageListService;
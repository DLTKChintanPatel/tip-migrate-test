// LINT_TAG 442A6098D505B8FAD29D74F82D55FF9562AA78863C4CEEB47D6F42746D255DEC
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
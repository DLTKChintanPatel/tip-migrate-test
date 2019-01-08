// LINT_TAG C1AF317236537158F01121DB444755FC312DAADE793D3C08B76261035DB3B172
'use strict';

class tmTrainingMethodListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmTrainingMethodListService( dataService );
    }
}

tmTrainingMethodListService.factory.$inject = [ 'dataService' ];
export default tmTrainingMethodListService;
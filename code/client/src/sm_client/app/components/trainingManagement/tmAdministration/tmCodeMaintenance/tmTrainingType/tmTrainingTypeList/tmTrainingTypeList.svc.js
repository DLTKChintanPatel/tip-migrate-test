// LINT_TAG 3CE67D1C127ADC69D34E35F1A5C74A79F229340D75974A0B54B5626E55E3D458
'use strict';

class tmTrainingTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmTrainingTypeListService( dataService );
    }
}

tmTrainingTypeListService.factory.$inject = [ 'dataService' ];
export default tmTrainingTypeListService;
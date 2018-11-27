// LINT_TAG E00148E3C4AA5D404C4554819ABDFF9D76A2DDA7CBE1EFBE4F6E5755558FF582
'use strict';

class repairQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairQueryService( dataService );
    }
}

repairQueryService.factory.$inject = [ 'dataService' ];
export default repairQueryService;

// LINT_TAG 4A9C73C7E138A0D0FFB0313A30E69145D8CC58922AF67593DF27BE4F8EA9ED38
'use strict';

class repairOrderListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairOrderListService( dataService );
    }
}

repairOrderListService.factory.$inject = [ 'dataService' ];
export default repairOrderListService;
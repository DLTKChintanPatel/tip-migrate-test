// LINT_TAG FEAD572EC832280CB6072174D59F45AAAE4BE18D1605423AA341FF093C7D31B5
'use strict';

class itemMasterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new itemMasterListService( dataService );
    }
}

itemMasterListService.factory.$inject = [ 'dataService' ];
export default itemMasterListService;

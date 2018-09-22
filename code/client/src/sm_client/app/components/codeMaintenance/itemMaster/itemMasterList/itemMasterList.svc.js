// LINT_TAG 69BF0C09B33D7C7021D25EBD1E9388C200138FCBF1627ED780070155CD07FF3B
'use strict';

class itemMasterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    massUpdateItemMaster(request){
        return this.dataService.massUpdateItemMaster(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterListService( dataService );
    }
}

itemMasterListService.factory.$inject = [ 'dataService' ];
export default itemMasterListService;

// LINT_TAG 86A1279A00CAC7934CABEAA55705EF7EA6AD119521489218CDA5E64EF8E6E41E
'use strict';

class itemMasterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    massUpdateItemMaster(request){
        return this.dataService.massUpdateItemMaster(request).then(result => result.data);
    }

    getBUObject(request){
        return this.dataService.getBUObject(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterListService( dataService );
    }
}

itemMasterListService.factory.$inject = [ 'dataService' ];
export default itemMasterListService;

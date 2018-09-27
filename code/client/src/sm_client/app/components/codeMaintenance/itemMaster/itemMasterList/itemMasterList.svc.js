// LINT_TAG 2CBB4AFCA1020625A744B7CC9D064F03DAAD2E7314751BE45B80B929ECB80239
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

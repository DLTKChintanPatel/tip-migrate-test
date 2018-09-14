'use strict';

class itemMasterSnControlService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    // getItemMasterList(request){
    //     return this.dataService.getItemMasterList(request).then(result => result.data);
    // }

    static factory ( dataService ) {
        return new itemMasterSnControlService( dataService );
    }
}

itemMasterSnControlService.factory.$inject = [ 'dataService' ];
export default itemMasterSnControlService;

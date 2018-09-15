// LINT_TAG B25B580BDDC5D076D071BD8E42CF19DCB4E32962FFB4D3D975174BAA861B6592
'use strict';

class itemMasterAlternatePartsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getAlternatePartListForItemMaster(request){
        return this.dataService.getAlternatePartListForItemMaster(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterAlternatePartsService( dataService );
    }
}

itemMasterAlternatePartsService.factory.$inject = [ 'dataService' ];
export default itemMasterAlternatePartsService;

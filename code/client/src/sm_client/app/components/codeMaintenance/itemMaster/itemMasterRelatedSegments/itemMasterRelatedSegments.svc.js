// LINT_TAG 3E19BC3B80688992EC70C5414B4179D5A97E04C805FF027E757AEF0B4BD0629F
'use strict';

class itemMasterRelatedSegmentsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getAlternatePartListForItemMaster(request){
        return this.dataService.getAlternatePartListForItemMaster(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterRelatedSegmentsService( dataService );
    }
}

itemMasterRelatedSegmentsService.factory.$inject = [ 'dataService' ];
export default itemMasterRelatedSegmentsService;

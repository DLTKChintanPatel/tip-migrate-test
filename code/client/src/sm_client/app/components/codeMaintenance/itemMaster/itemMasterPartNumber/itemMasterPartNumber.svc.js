// LINT_TAG CDCC320B092950A7E9D034386F60CBEA89EBCF54773066239E9246A232A4E036
'use strict';

class itemMasterPartNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    // getItemMasterList(request){
    //     return this.dataService.getItemMasterList(request).then(result => result.data);
    // }

    validatePartNum(request) {
        return this.dataService.validatePartNum(request).then(result => result.data);
    }

    getCommodityCode(request) {
        return this.dataService.getCommodityList(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new itemMasterPartNumberService( dataService );
    }
}

itemMasterPartNumberService.factory.$inject = [ 'dataService' ];
export default itemMasterPartNumberService;

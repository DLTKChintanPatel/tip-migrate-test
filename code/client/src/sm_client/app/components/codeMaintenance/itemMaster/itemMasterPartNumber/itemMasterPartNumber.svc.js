// LINT_TAG F4102B3A5EFEA1A7FCBEFDB117654877D22D799ABE783F42C8FDB0B8447F526F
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

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    getSavedCustomElementDataForIm ( request ) {
        return this.dataService.getSavedCustomElementDataForItemMaster( request ).then( result => result.data );
    }

    saveImCustomElementData ( request ) {
        return this.dataService.saveImCustomElementData( request ).then( result => result.data );
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new itemMasterPartNumberService( dataService );
    }
}

itemMasterPartNumberService.factory.$inject = [ 'dataService' ];
export default itemMasterPartNumberService;

// LINT_TAG 7AA7E0AA266366C5682EAF29D3166C423D460B93E165E588ECA4313CBB483D28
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
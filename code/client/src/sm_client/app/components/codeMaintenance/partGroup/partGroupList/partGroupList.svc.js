// LINT_TAG 7D05284D2E12D0F6F517831427BD0E2C43ECF63C4FC0D80A59EB3A3F39FCE60
'use strict';

class partGroupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupListService( dataService );
    }
}

partGroupListService.factory.$inject = [ 'dataService' ];
export default partGroupListService;

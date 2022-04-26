// LINT_TAG 4786C71577D281B77240C5660855829D4B618D1601F4A6FE0DC1275D0D6FB4DD
'use strict';

class CharManagementService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateCharManagement(params) {
        return this.dataService.saveOrUpdateCharManagement(params).then(result => result.data);
    }

    getCharManagementActivePartNumRelList( params ) {
        return this.dataService.getCharManagementActivePartNumRelList( params ).then( result => result.data );
    }
    getCharManagementAllBubbles(params) {
        return this.dataService.getCharManagementAllBubbles(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new CharManagementService( dataService );
    }
}

CharManagementService.factory.$inject = [ 'dataService' ];
export default CharManagementService;

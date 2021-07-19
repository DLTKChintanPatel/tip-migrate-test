// LINT_TAG D6000ACA5F5CC979F90C4894B205F4BD6CC9CB460D4993895A74B77371CDBEE4
'use strict';

class CharManagementService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateCharManagement(params) {
        return this.dataService.saveOrUpdateCharManagement(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new CharManagementService( dataService );
    }
}

CharManagementService.factory.$inject = [ 'dataService' ];
export default CharManagementService;

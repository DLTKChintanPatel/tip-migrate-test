// LINT_TAG 10116F4946050E90FD74C93A49E23074466B487C5FB08F85E4BD786A51DF4ACF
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

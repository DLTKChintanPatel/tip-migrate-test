// LINT_TAG 96120AE4CDFD273E08C16A92CA65E31C185B071E41BAD1BAA8257F4E4985AA63
'use strict';

class DepartmentQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getDepartmentList(params) {
        return this.dataService.getDepartmentListForCodeMaintenance(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new DepartmentQueryService( dataService );
    }
}

DepartmentQueryService.factory.$inject = [ 'dataService' ];
export default DepartmentQueryService;
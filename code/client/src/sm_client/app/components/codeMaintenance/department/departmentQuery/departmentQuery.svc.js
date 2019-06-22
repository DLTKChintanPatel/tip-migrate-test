// LINT_TAG 147BF0D074E1B955EC4C0ECC185619A0737BC4B0426D4F58BEB68023E5F0F2E2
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
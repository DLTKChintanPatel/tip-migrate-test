// LINT_TAG 4468358BD2A7543C42C2A4E7A56EF26F824E8F2493B52A1AFB899051F6C5F924
'use strict';

class DepartmentFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateDepartmentListForCodeMaintenance(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new DepartmentFormViewService( dataService );
    }
}

DepartmentFormViewService.factory.$inject = [ 'dataService' ];
export default DepartmentFormViewService;

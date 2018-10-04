// LINT_TAG F9C0468D5106D34FD4DB64951FE953576AA0240F83959ADCC8CD0F4F02DE90BE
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

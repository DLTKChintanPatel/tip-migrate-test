// LINT_TAG D30CD1EA08A56015E26E56BF78A667DE86E66B20D8E7A40AF03CEFA1EEA1F856
'use strict';

class DepartmentService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateDepartmentRecord(params) {
        return this.dataService.saveOrUpdateDepartmentListForCodeMaintenance(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DepartmentService( dataService );
    }
}

DepartmentService.factory.$inject = [ 'dataService' ];
export default DepartmentService;
// LINT_TAG 4F78EB53AE7A3FDABB80C255D931749FF42DED12A38903EC9D30672DB0D2B455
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
// LINT_TAG C9D21E1CC8CCD633C2C3D4462784CC42489F3FF6008C5DB113D663EC995CC4B0
'use strict';

class TaskcodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateTaskcodeListForCodeMaintenance(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new TaskcodeFormViewService( dataService );
    }
}

TaskcodeFormViewService.factory.$inject = [ 'dataService' ];
export default TaskcodeFormViewService;

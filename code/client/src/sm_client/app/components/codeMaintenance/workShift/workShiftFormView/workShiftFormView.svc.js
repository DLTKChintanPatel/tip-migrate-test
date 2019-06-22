// LINT_TAG A9C4A2881939603705C0D0068ED1403148AB15B99FBB8E60F62B3E6D72AB460C
'use strict';

class WorkShiftFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateWorkShiftForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new WorkShiftFormViewService(dataService);
    }
}

WorkShiftFormViewService.factory.$inject = ['dataService'];
export default WorkShiftFormViewService;

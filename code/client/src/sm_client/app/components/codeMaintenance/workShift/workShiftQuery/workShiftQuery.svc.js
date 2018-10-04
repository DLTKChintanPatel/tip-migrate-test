// LINT_TAG 8539C704639695CD911D97C0F08D9125DFCD4DE4682EE1ABA2E7F84690856BD8
'use strict';

class WorkShiftQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getWorkShiftList(params) {
        return this.dataService.getWorkShiftsForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new WorkShiftQueryService(dataService);
    }
}

WorkShiftQueryService.factory.$inject = ['dataService'];
export default WorkShiftQueryService;

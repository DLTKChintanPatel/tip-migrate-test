// LINT_TAG E959CF3963005F4E9A765CE4D6557E3EAE1E3D71E7975B5A43D5941BD1BB72E2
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

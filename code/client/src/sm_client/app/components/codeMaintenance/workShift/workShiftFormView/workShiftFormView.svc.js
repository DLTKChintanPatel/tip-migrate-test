// LINT_TAG BAB663CCC3AC8EC409C168602A8BC4B306368B01981C3704EA450AA86EBA5AA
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

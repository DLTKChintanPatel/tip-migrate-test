// LINT_TAG 847BBD99312502872D5636648F94D0F3691783FA7C68A8CD147274E38AA50C7E
'use strict';

class WorkShiftService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteOrReactivateWorkShiftRecord(params) {
        return this.dataService.saveOrUpdateWorkShiftForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new WorkShiftService(dataService);
    }
}

WorkShiftService.factory.$inject = ['dataService'];
export default WorkShiftService;

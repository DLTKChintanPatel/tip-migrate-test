// LINT_TAG BF37F58F0165C11F834D9D5B63072389EDCB1AECB5D647C95895E1C154E2C559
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

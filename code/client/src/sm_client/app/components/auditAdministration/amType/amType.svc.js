// LINT_TAG F58441E478482941BF321EE279084699A12284941971A181DB189C5682FCC197
'use strict';

class AmTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    updateSaveAmTypeRecord(params) {
        return this.dataService.updateSaveAmTypeRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        return new AmTypeService(dataService);
    }
}

AmTypeService.factory.$inject = ['dataService'];
export default AmTypeService;
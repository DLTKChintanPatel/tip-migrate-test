// LINT_TAG AD5D8AA71BA68C59698740BF6C9D568B082CA4732C1477CDF238853FAA871D70
'use strict';
import $log from 'hlog';

class projectToProgramRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new projectToProgramRelationListService(dataService);
    }
}

projectToProgramRelationListService.factory.$inject = ['dataService'];
export default projectToProgramRelationListService;
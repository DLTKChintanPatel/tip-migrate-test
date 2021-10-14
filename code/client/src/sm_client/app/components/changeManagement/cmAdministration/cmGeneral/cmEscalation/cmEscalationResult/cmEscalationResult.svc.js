// LINT_TAG 7E065824ED7ABC3D06A3902791B248E64178054FD367FCC7F1FB2E8D3A667700
'use strict';
import $log from 'hlog';

class cmEscalationResultService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    validateAssignToData(request) {
        return this.dataService.validateAssignToData(request).then(result => result.data);
    }

    saveCmEscalationData(request) {
        return this.dataService.saveCmEscalationData(request).then(result => result.data);
    }

    static factory (dataService) {
        return new cmEscalationResultService(dataService);
    }
}

cmEscalationResultService.factory.$inject = [ 'dataService' ];
export default cmEscalationResultService;